// 获取DOM元素
const uploadPhotoDiv = document.getElementById('upload-photo');
const photoListDiv = document.getElementById('photo-list');
const photoUploadInput = document.getElementById('photo-upload-input');
const photoNameInput = document.getElementById('photo-name-input');
const photoLevelInput = document.getElementById('photo-level-input');
const uploadBtn = document.getElementById('upload-btn');

// 上传按钮状态检查
function checkUploadButtonState() {
    if (photoUploadInput.files.length > 0 && photoNameInput.value !== '' && photoLevelInput.value !== '') {
        uploadBtn.disabled = false;
    } else {
        uploadBtn.disabled = true;
    }
}

// 监听输入框和文件选择框的变化
photoUploadInput.addEventListener('change', checkUploadButtonState);
photoNameInput.addEventListener('input', checkUploadButtonState);
photoLevelInput.addEventListener('input', checkUploadButtonState);

// 点击确认上传按钮
uploadBtn.addEventListener('click', function() {
    // 执行上传逻辑，包括将数据发送到后端保存，并刷新照片列表
    // 你需要在这里使用JavaScript或AJAX与后端进行通信，发送数据并接收响应
    // 成功上传后，可以刷新照片列表
    refreshPhotoList();
});

// 刷新照片列表
function refreshPhotoList() {
    // 执行获取照片列表的逻辑，包括从后端获取数据，并生成HTML展示
    // 你需要在这里使用JavaScript或AJAX与后端进行通信，获取数据并生成HTML
    // 将生成的HTML插入到photoListDiv中
    // 示例：假设photos是从后端获取的照片数据的数组
    const photos = [
        { id: 1, name: '照片1', level: '等级1', path: '/media/photo/photo1.jpg' },
        { id: 2, name: '照片2', level: '等级2', path: '/media/photo/photo2.jpg' },
        // 其他照片数据
    ];
    let html = '';
    for (const photo of photos) {
        html += `
            <div class="photo-row">
                <img src="${photo.path}" alt="${photo.name}" />
                <span>${photo.name} - ${photo.level}</span>
                <button class="edit-btn">编辑</button>
                <button class="delete-btn">删除</button>
            </div>
        `;
    }
    if (photos.length === 0) {
        html += '<div class="empty-row">没有照片数据</div>';
    }
    html += '<div class="empty-row"><button id="add-new-btn">新员工添加！</button></div>';
    photoListDiv.innerHTML = html;

    // 绑定编辑按钮和删除按钮的点击事件
    const editBtns = document.querySelectorAll('.edit-btn');
    const deleteBtns = document.querySelectorAll('.delete-btn');
    for (const editBtn of editBtns) {
        editBtn.addEventListener('click', function() {
            // 执行编辑逻辑
        });
    }
    for (const deleteBtn of deleteBtns) {
        deleteBtn.addEventListener('click', function() {
            // 执行删除逻辑
            });
            }
        // 添加新员工按钮的点击事件
    const addNewBtn = document.getElementById('add-new-btn');
    addNewBtn.addEventListener('click', function() {
        // 执行添加新员工逻辑
    });
}

// 初始化页面，刷新照片列表
refreshPhotoList();
