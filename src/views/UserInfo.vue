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
                                {{userPassword}}  <el-button type="text">修改密码</el-button>
<!--                                <modal-->
<!--                                    v-model="changePsdData.changePsdModel"-->
<!--                                    :closable="false"-->
<!--                                    :mask-closable="false"-->
<!--                                    title="修改密码"-->
<!--                                    @on-ok="changePsdOk"-->
<!--                                    @on-cancel="changePsdCancel">-->
<!--                                    <div>-->
<!--                                        <p style="display: inline-block; width: 100px">原密码：</p>-->
<!--                                        <input type="password" :maxlength="20" v-model="changePsdData.oldPsd" placeholder="请输入原密码..." style="width: 200px" @on-blur="oldPsdValid" @on-focus="oldPsdValid_focus">-->

<!--                                    </div>-->
<!--                                </modal>-->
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
    import userImage from '../assets/userImage.jpeg'
    export default {
        name: "UserInfo",
        data () {
            return {
                userID: '*********',
                userName: '*****',
                userImage: userImage,
                userEmail: '******@example.com',
                userPhone: '***********',
                userWeChat: '******',
                userPassword: '******',
                userRePsd: '',
                changePsdData: {
                    changePsdModel: false,
                    oldPsd: '',
                    oldPsd_psdLog_noBlank: '密码不能为空',
                    oldPsd_psdLog_noBlank_Flag: 'none',
                    newPsd: '',
                    newPsd_psdLog_noBlank: '密码不能为空',
                    newPsd_psdLog_noBlank_Flag: 'none',
                    psdLog_pattern: '密码由5-20位数字字母组成',
                    psdLog_pattern_Flag: 'none',
                    againNewPsd: '',
                    againNewPsd_psdLog_noBlank: '密码不能为空',
                    againNewPsd_psdLog_noBlank_Flag: 'none',
                    psdLog_equality: '两次输入密码不相等',
                    psdLog_equality_Flag: 'none'
                }
            }
        },
        methods: {
            changeName() {
                this.$prompt('输入用户名', '提示', {
                    confirmButtonText: '确定',
                    cancelButtonText: '取消',
                }).then(({value}) => {
                    this.$message({
                        type: 'success',
                        message: '修改成功！'
                    })
                    this.$store.state.userName = value
                }).catch(() => {
                    this.$message({
                        type: 'info',
                        message: '取消'
                    });
                });
            },
            changePsd: function () {
                this.changePsdModel = true;
            },
            oldPsdValid: function () {
                console.log(this.changePsdData.oldPsd)
                if (this.changePsdData.oldPsd !== '') {
                    this.changePsdData.oldPsd_psdLog_noBlank_Flag = 'none'
                } else {
                    this.changePsdData.oldPsd_psdLog_noBlank_Flag = 'block'
                }
            },
            oldPsdValid_focus: function () {
                this.changePsdData.oldPsd_psdLog_noBlank_Flag = 'none'
            },
            newPsdValid: function () {
                console.log(this.changePsdData.newPsd)
                if (this.changePsdData.newPsd !== '') {
                    this.changePsdData.newPsd_psdLog_noBlank_Flag = 'none';
                    let pattern = /^[a-zA-Z0-9]{6,20}$/;
                    if (!pattern.test(this.changePsdData.newPsd)) {
                        this.changePsdData.psdLog_pattern_Flag = 'block'
                    } else {
                        this.changePsdData.psdLog_pattern_Flag = 'none'
                    }
                } else {
                    this.changePsdData.newPsd_psdLog_noBlank_Flag = 'block'
                }
            },
            newPsdValid_focus: function () {
                this.changePsdData.newPsd_psdLog_noBlank_Flag = 'none';
                this.changePsdData.psdLog_pattern_Flag = 'none';
            },
            againNewPsdValid: function () {
                console.log(this.changePsdData.againNewPsd)
                if (this.changePsdData.againNewPsd !== '') {
                    this.changePsdData.againNewPsd_psdLog_noBlank_Flag = 'none';
                    if (this.changePsdData.againNewPsd !== this.changePsdData.newPsd) {
                        this.changePsdData.psdLog_equality_Flag = 'block'
                    } else {
                        this.changePsdData.psdLog_equality_Flag = 'none'
                    }
                } else {
                    this.changePsdData.againNewPsd_psdLog_noBlank_Flag = 'none'
                }
            },
            againNewPsdValid_focus: function () {
                this.changePsdData.againNewPsd_psdLog_noBlank_Flag = 'none';
                this.changePsdData.psdLog_equality_Flag = 'none'
            },

            changePsdOk: function () {
                let self = this;
                // console.log(self.validPsd())
                if (self.validPsd() == 1) {
                    axios.post('#', {
                        password: self.changePsdData.oldPsd,
                        newPassword: self.changePsdData.newPsd
                    }).then(function (response) {
                        let data = response.data.data;
                        let status = response.data.status;
                        if (status == '0') {
                            self.$Message.success(data);
                        }
                    }).catch(function (error) {
                        self.$Message.error('修改密码失败，请重新修改！');
                    })
                } else {
                    self.$Message.error('修改密码失败，请重新修改！');
                }
            },
            changePsdCancel: function () {

            }
        }
    }
</script>

<style scoped>

.main {
    background-color: #E4E7ED;
}

.container {
    padding: 100px;
    padding-top: 60px;
    height: 100%;
}

.aside {
    width: 300px;
    height: 540px;
    background-color: #FFFFFF;
    padding-left: 100px;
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
.none {

}
</style>