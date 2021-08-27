<template>
    <div class="main">
        <el-container class="container">
            <el-aside class="aside">
                <el-avatar :src="userImage" shape="circle" :size="90" class="avatar"></el-avatar>
                <h4>ID:{{userID}}</h4>
            </el-aside>
            <el-main class="info_main">
                <h2>个人信息</h2>
                <table class="table">
                    <tbody>
                        <tr class="tr">
                            <td>用户名：</td>
                            <td>
                                {{userName}}  <el-button type="text" @click="changeName">修改</el-button>
                            </td>
                        </tr>
                        <tr class="tr">
                            <td>密码：</td>
                            <td>
                                {{userPassword}}  <el-button type="text" @click="popup=true">修改密码</el-button>
                                <el-dialog title="修改密码" :visible.sync="popup" width="30%" class="dialog" center>
                                    <span class="span">输入旧密码</span><br/><br/>
                                    <el-input v-model="oldPsd" show-password></el-input><br/><br/>
                                    <span>输入新密码</span><br/><br/>
                                    <el-input v-model="newPsd" show-password></el-input><br/><br/>
                                    <span>再次确认密码</span><br/><br/>
                                    <el-input v-model="againPsd" show-password></el-input><br/><br/>
                                    <span slot="footer" class="dialog-footer">
                                        <el-button @click="changePsdCancel">取 消</el-button>
                                        <el-button type="primary" @click="changePsd">确 定</el-button>
                                    </span>
                                </el-dialog>
                            </td>
                        </tr>
                        <tr class="tr">
                            <td>邮箱：</td>
                            <td>
                                {{userEmail}}  <el-button type="text">解绑</el-button>
                            </td>
                        </tr>
                        <tr class="tr">
                            <td>手机号：</td>
                            <td>
                                {{userPhone}}  <el-button type="text">解绑</el-button>
                            </td>
                        </tr>
                        <tr class="tr">
                            <td>微信：</td>
                            <td>
                                {{userWeChat}}  <el-button type="text">解绑</el-button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </el-main>
        </el-container>
    </div>
</template>

<script>
    import userImage from '../../assets/userImage.jpeg'
    export default {
        name: "UserInfo",
        mounted() {
            this.$axios.get('/api/my_info').then((response) => {
                console.log(response.data);
                this.userID = response.data.data.user.userID;
                this.userName = response.data.data.user.userName;
                this.userPassword = response.data.data.user.userPassword;
                this.userEmail = response.data.data.user.email;
            })
        },
        data () {
            return {
                popup: false,

                userID: '*********',
                userName: '*****',
                userImage: userImage,
                userEmail: '******@example.com',
                userPhone: '***********',
                userWeChat: '******',
                userPassword: '******',

                oldPsd: '',
                newPsd: '',
                againPsd: '',
            }
        },
        methods: {
            changeName() {
                this.$prompt('输入用户名', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                    inputPattern: /^[a-zA-Z0-9]{6,20}$/,
                    inputErrorMessage: '用户名格式错误',
                }).then(({ value }) => {
                    this.$message({
                        type: 'success',
                        message: '修改成功！'
                    });
                    this.userName = value;
                    this.$axios.post('/api/change_name', {
                        name: value,
                    })
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '取消'
                    });
                });
            },
            changePsd: function () {
                if (this.oldPsd !== '' && this.newPsd !== '' && this.againPsd !== '') {
                    this.$axios.post('/api/change_password', {
                       old_password: this.oldPsd,
                       new_password: this.newPsd,
                       re_new_password: this.againPsd,
                    }).then((response) => {
                        console.log(response.data);
                        if (response.data.msg === '修改密码成功') {
                            this.$message ({ type: 'success', message: '修改成功'});
                            this.userPassword = this.newPsd;
                            this.oldPsd = this.newPsd = this.againPsd = '';
                            this.popup = false;
                        } else {
                            this.$message ({ type: 'info', message: response.data.msg});
                            this.newPsd = this.againPsd = '';
                        }
                    });
                } else {
                    this.$message({
                        type: 'info',
                        message: '密码不能为空',
                    })
                }
            },
            changePsdCancel: function () {
                this.$message({
                    type: 'info',
                    message: '取消',
                });
                this.oldPsd = this.newPsd = this.againPsd = '';
                this.popup = false;
            }
        }
    }
</script>

<style scoped>

.main {
    /*background-color: #E4E7ED;*/
}

.container {
    padding: 0 0 80px;
    height: 100%;
}

.aside {
    width: 300px;
    height: 540px;
    background-color: #FFFFFF;
    padding-left: 100px;
    border-radius: 10px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

.avatar {
    margin-top: 160px;
}

.aside h4 {
    padding-top: 30px;
}

.info_main {
    background-color: #FFFFFF;
    margin-left: 20px;
    border-radius: 10px;
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
}

h2 {
    text-align: left;
    padding-left: 50px;
    padding-bottom: 50px;
}

.table {
    padding-left: 80px;
    width: 500px;
}

.tr {
    height: 60px;
}

.dialog {
    padding-top: 60px;
}

.span {
    height: 30px;
}
.none {

}
</style>