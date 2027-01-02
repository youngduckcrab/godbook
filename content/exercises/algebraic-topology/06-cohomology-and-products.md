---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[0-코사슬의 코경계를 곱하기]
$R$가 가환환이고 $X$가 위상공간이며 $u, v, u_1, \dots, u_n \in C^0(X; R)$($n \ge 1$)이라 하자. $u$의 점 $x$에서의 값을 $u(x)$로 쓴다.

1. 다음 두 등식을 라이프니츠 규칙으로 보여라.
   $$
   \begin{aligned}
   d^0u \smile d^0v &= d^1(u \smile d^0v) \\
   &= -d^1(d^0u \smile v)
   \end{aligned}
   $$
2. 꼭짓점 $v_0, v_1, v_2$의 상이 차례로 $x_0, x_1, x_2$인 $\sigma \in \operatorname{Sing}_2(X)$에서 $d^0u \smile d^0v$와 $d^1(u \smile d^0v)$의 값을 각각 직접 계산하여 첫 등식을 확인하여라.
3. $d^0u_1 \smile \cdots \smile d^0u_n$의 $\sigma \in \operatorname{Sing}_n(X)$에서의 값을 구하고, 이 코사슬이 $n$차 코경계임을 보여라.
:::

:::solution
1. [[cup-product|컵곱과 코호몰로지 환]]의 (1)에서 $u$의 차수는 $0$이고 $d^1(d^0v) = 0$이므로
   $$
   \begin{aligned}
   &d^1(u \smile d^0v) \\
   &\quad = d^0u \smile d^0v + u \smile d^1(d^0v) \\
   &\quad = d^0u \smile d^0v
   \end{aligned}
   $$
   이다. $d^0u$의 차수는 $1$이므로
   $$
   \begin{aligned}
   &d^1(d^0u \smile v) \\
   &\quad = d^1(d^0u) \smile v - d^0u \smile d^0v \\
   &\quad = -d^0u \smile d^0v
   \end{aligned}
   $$
   이다.

2. $1$-단체 $\tau$의 시작점이 $x$, 끝점이 $y$이면 $(d^0u)(\tau) = u(y) - u(x)$이다. 컵곱은 앞 $1$-면과 뒤 $1$-면에서의 값의 곱이므로
   $$
   \begin{aligned}
   &(d^0u \smile d^0v)(\sigma) \\
   &= (u(x_1) - u(x_0)) \\
   &\quad \cdot (v(x_2) - v(x_1))
   \end{aligned}
   $$
   이다. 한편 $g = u \smile d^0v$의 $\tau$에서의 값은 $u(x)(v(y) - v(x))$이므로, 변 $v_1v_2$, $v_0v_2$, $v_0v_1$의 차례로
   $$
   \begin{aligned}
   &(d^1g)(\sigma) \\
   &= u(x_1)(v(x_2) - v(x_1)) \\
   &\quad - u(x_0)(v(x_2) - v(x_0)) \\
   &\quad + u(x_0)(v(x_1) - v(x_0))
   \end{aligned}
   $$
   이다. 뒤의 두 항의 합은 $-u(x_0)(v(x_2) - v(x_1))$이므로 두 값은 같다.

3. $\sigma$의 꼭짓점의 상을 $x_0, \dots, x_n$이라 하자. 컵곱의 정의를 거듭 쓰면 $i$번째 인자는 변 $v_{i-1}v_i$에서 계산되므로
   $$
   \begin{aligned}
   &(d^0u_1 \smile \cdots \smile d^0u_n)(\sigma) \\
   &\quad = \prod_{i=1}^{n} (u_i(x_i) - u_i(x_{i-1}))
   \end{aligned}
   $$
   이다.

   $n = 1$이면 $d^0u_1$은 코경계이다. $n \ge 2$이면 $w = d^0u_2 \smile \cdots \smile d^0u_n$으로 두자. 코사이클의 컵곱은 코사이클이므로 $d^{n-1}w = 0$이고, 1과 같은 계산으로
   $$
   \begin{aligned}
   &d^{n-1}(u_1 \smile w) \\
   &\quad = d^0u_1 \smile w + u_1 \smile d^{n-1}w \\
   &\quad = d^0u_1 \smile w
   \end{aligned}
   $$
   이다. 따라서 이 코사슬은 $u_1 \smile w$의 코경계이다.
:::

:::exercise[정수 계수의 1차 류와 꼬임]
1. 모든 위상공간 $X$에서 $H^1(X; \mathbb{Z})$는 꼬임 없는 아벨군임을 보여라. $X$가 유한 CW 복합체라고 가정하지 않는다.
2. 차수 $1$을 $2$로 바꾸면 거짓이 되는 $X$를 하나 들어라.
:::

:::solution
1. $f \in Z^1(X; \mathbb{Z})$이고 자연수 $m$에 대하여 $mf$가 코경계라 하자. $mf = d^0u$인 $u \in C^0(X; \mathbb{Z})$가 있다. $f$가 코경계임을 보이면 된다.

   점 $x$마다 $u(x)$를 $m$으로 나눈 나머지를 $r(x)$라 하자. $0 \le r(x) < m$이고 $r(x)$는 $u(x)$로 정해지므로 $r \in C^0(X; \mathbb{Z})$이다. $\tau$가 시작점이 $x$, 끝점이 $y$인 특이 $1$-단체이면
   $$
   \begin{aligned}
   u(y) - u(x) &= (d^0u)(\tau) \\
   &= m f(\tau)
   \end{aligned}
   $$
   이므로 $u(x)$와 $u(y)$의 나머지는 같다. 곧 $r(y) = r(x)$이고 $(d^0r)(\tau) = 0$이다. $\tau$는 아무 $1$-단체이므로 $d^0r = 0$이다.

   이제 $v(x) = (u(x) - r(x))/m$은 정수이고 $v \in C^0(X; \mathbb{Z})$이며
   $$
   m\,d^0v = d^0u - d^0r = mf
   $$
   이다. 단체마다 정수에서 $m$을 지우면 $f = d^0v$이다. 그러므로 $[f] = 0$이다.

2. $X = \mathbb{R}\mathrm{P}^2$를 잡는다. 이것은 유한 CW 복합체이고 $H_1(X; \mathbb{Z}) \cong \mathbb{Z}_2$, $H_2(X; \mathbb{Z})$는 영가군이다([[homology-of-projective-spaces|사영공간의 호몰로지]]의 (2), (3)). [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (5)에 의해 $H^2(X; \mathbb{Z}) \cong \mathbb{Z}_2$이고, 이것은 꼬임 없는 가군이 아니다.
:::

:::exercise[어떤 평가로도 보이지 않는 곱]
$X = \mathbf{M}_4$는 [[circle-with-a-disk-attached|원에 원판을 4바퀴로 붙인 공간]]이고 $Y = \mathbb{S}^2$라 하자. 계수는 $\mathbb{Z}$이다.

1. 모든 $n$에서 $H^n(X \times Y; \mathbb{Z})$를 구하여라.
2. $a$가 $H^2(X; \mathbb{Z})$의 생성원이고 $b$가 $H^2(Y; \mathbb{Z})$의 생성원이라 하자. $(a \times 1) \smile (1 \times b)$의 위수를 구하여라.
3. 2의 곱은 모든 $\xi \in H_4(X \times Y; \mathbb{Z})$에서 평가가 $0$임을 보여라. 이로부터 "모든 평가가 $0$이면 류가 $0$이다"는 말에 대하여 무엇을 알 수 있는가?
:::

:::solution
$X$는 유한 CW 복합체와 위상동형이다([[polygon-quotients-and-their-homology|변을 붙인 다각형과 정해 준 호몰로지]]의 (1)과 (4)의 (iii)). 그 정수 계수 호몰로지는 $0$차에서 $\mathbb{Z}$, $1$차에서 $\mathbb{Z}_4$이고 나머지는 영가군이다([[kunneth-examples|곱공간의 호몰로지의 예]]의 (4)). $Y$도 유한 CW 복합체이고 호몰로지는 $0$차와 $2$차에서 $\mathbb{Z}$이며 나머지는 영가군이다.

1. [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (5)에 의해 $H^p(X; \mathbb{Z})$는 $p = 0, 2$에서 $\mathbb{Z}$, $\mathbb{Z}_4$이고 나머지는 영가군이며, $H^q(Y; \mathbb{Z})$는 $q = 0, 2$에서 $\mathbb{Z}$이고 나머지는 영가군이다. $H^q(Y; \mathbb{Z})$는 모두 평탄하므로 [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (2)에 의해 $a' \otimes b'$을 $a' \times b'$으로 보내는 준동형들은
   $$
   \begin{aligned}
   &\bigoplus_{p=0}^{n} H^p(X; \mathbb{Z}) \otimes_{\mathbb{Z}} H^{n-p}(Y; \mathbb{Z}) \\
   &\quad \cong H^n(X \times Y; \mathbb{Z})
   \end{aligned}
   $$
   를 준다. 따라서
   $$
   \begin{aligned}
   H^0 &\cong \mathbb{Z}, \\
   H^2 &\cong \mathbb{Z}_4 \oplus \mathbb{Z}, \\
   H^4 &\cong \mathbb{Z}_4
   \end{aligned}
   $$
   이고 나머지는 영가군이다.

2. [[cup-product|컵곱과 코호몰로지 환]]의 (6)의 (ii)에 의해 $a \times 1 = \operatorname{pr}_1^*a$, $1 \times b = \operatorname{pr}_2^*b$이므로 그 곱은 $a \times b$이다. $b$는 $\mathbb{Z}$와 동형인 $H^2(Y; \mathbb{Z})$의 기저를 이루므로, $a'$을 $a' \otimes b$로 보내는 것은 동형사상 $H^2(X; \mathbb{Z}) \to H^2(X; \mathbb{Z}) \otimes_{\mathbb{Z}} H^2(Y; \mathbb{Z})$이다. 1의 동형사상과 합치면 $a'$을 $a' \times b$로 보내는 것은 $H^2(X; \mathbb{Z})$에서 $H^4(X \times Y; \mathbb{Z})$로의 동형사상이다. $a$의 위수가 $4$이므로 $a \times b$의 위수도 $4$이다.

3. $H_q(Y; \mathbb{Z})$가 모두 꼬임 없는 가군이므로 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (4)의 (i)에 의해
   $$
   \begin{aligned}
   &H_4(X \times Y; \mathbb{Z}) \\
   &\ \cong \bigoplus_{p=0}^{4} \bigl(H_p(X; \mathbb{Z}) \\
   &\qquad \otimes_{\mathbb{Z}} H_{4-p}(Y; \mathbb{Z})\bigr)
   \end{aligned}
   $$
   이다. $H_p(X; \mathbb{Z})$는 $p = 0, 1$에서만, $H_{4-p}(Y; \mathbb{Z})$는 $p = 2, 4$에서만 영가군이 아니므로 모든 성분이 영가군이다. 그러므로 $\xi = 0$뿐이고 평가는 $0$이다.

   $a \times b \ne 0$이므로 그 말은 정수 계수에서 거짓이다. 곧 평가 준동형 $h$는 단사가 아닐 수 있다. 보편 계수 정리의 (5)에 의해 $h$의 핵은 꼬임 부분이고, 여기서는 $H^4(X \times Y; \mathbb{Z})$ 전체가 꼬임이다. 체 계수이면 유한 CW 복합체에서 $h$가 동형사상이므로((4)의 (ii)) 이런 일이 없다.
:::

:::exercise[법 4로 올릴 수 있는 1차 류]
$\pi : \mathbb{Z}_4 \to \mathbb{Z}_2$가 $[k]$를 $[k]$로 보내는 준동형이고 $X$가 위상공간이라 하자.

1. $a \in H^1(X; \mathbb{Z}_2)$라 하자. $a \smile a = 0$인 것은 정확히 $a = \pi_*b$인 $b \in H^1(X; \mathbb{Z}_4)$가 있을 때임을 보여라. 힌트: 정수 $k$에 대하여 $k(k-1)/2$의 홀짝은 $k$를 $4$로 나눈 나머지로 정해진다.
2. $X = \mathbb{R}\mathrm{P}^2$이면 $H^1(X; \mathbb{Z}_2)$에 $\pi_*$의 상에 들지 않는 원소가 있고, $X = \mathbf{M}_4$([[circle-with-a-disk-attached|원에 원판을 4바퀴로 붙인 공간]])이면 $H^1(X; \mathbb{Z}_2)$의 모든 원소의 제곱이 $0$임을 보여라.
:::

:::solution
$2$-단체 $\sigma$의 변 $v_0v_1$, $v_1v_2$, $v_0v_2$를 $\sigma_{01}$, $\sigma_{12}$, $\sigma_{02}$로 쓴다. $1$-코사슬 $g$에서 $(d^1g)(\sigma) = g(\sigma_{12}) - g(\sigma_{02}) + g(\sigma_{01})$이고, $(f \smile f)(\sigma) = f(\sigma_{01})f(\sigma_{12})$이다.

1. **올림이 있을 때.** 정수 $k$에서
   $$
   \begin{aligned}
   &\frac{(k+4)(k+3)}{2} - \frac{k(k-1)}{2} \\
   &\quad = 4k + 6
   \end{aligned}
   $$
   은 짝수이므로, $[k]$를 $k(k-1)/2$의 법 $2$의 류로 보내는 함수 $\beta : \mathbb{Z}_4 \to \mathbb{Z}_2$가 잘 정해진다. 또
   $$
   \begin{aligned}
   &\frac{(k+l)(k+l-1)}{2} \\
   &\quad = \frac{k(k-1)}{2} + \frac{l(l-1)}{2} + kl
   \end{aligned}
   $$
   이므로 모든 $s, t \in \mathbb{Z}_4$에서 $\beta(s + t) = \beta(s) + \beta(t) + \pi(s)\pi(t)$이다.

   $b = [g]$, $g \in Z^1(X; \mathbb{Z}_4)$라 하고 $f = \pi \circ g$라 하자. $a = [f]$이다. $1$-단체 $\tau$에서의 값이 $\beta(g(\tau))$인 코사슬을 $e \in C^1(X; \mathbb{Z}_2)$라 하자. $d^1g = 0$이므로 $g(\sigma_{02}) = g(\sigma_{01}) + g(\sigma_{12})$이고, $\mathbb{Z}_2$에서는 $-1 = 1$이므로
   $$
   \begin{aligned}
   &(d^1e)(\sigma) \\
   &= \beta(g(\sigma_{12})) + \beta(g(\sigma_{01})) \\
   &\quad + \beta(g(\sigma_{01}) + g(\sigma_{12})) \\
   &= f(\sigma_{01})f(\sigma_{12})
   \end{aligned}
   $$
   이다. 곧 $d^1e = f \smile f$이고 $a \smile a = 0$이다.

   **제곱이 $0$일 때.** $a = [f]$이고 $f \smile f = d^1e$인 $e \in C^1(X; \mathbb{Z}_2)$가 있다고 하자. $1$-단체 $\tau$마다 $f(\tau)$의 류에 드는 정수를 $0$과 $1$ 가운데에서 잡은 것을 $\hat f(\tau)$, $e(\tau)$에 대한 것을 $\hat e(\tau)$라 하자. $\hat f, \hat e \in C^1(X; \mathbb{Z})$이다. $f(\sigma_{02}) = f(\sigma_{01}) + f(\sigma_{12})$이므로
   $$
   \begin{aligned}
   &(d^1\hat f)(\sigma) \\
   &= \hat f(\sigma_{01}) + \hat f(\sigma_{12}) - \hat f(\sigma_{02}) \\
   &= 2\hat f(\sigma_{01})\hat f(\sigma_{12})
   \end{aligned}
   $$
   이다. 실제로 $\hat f(\sigma_{01})$과 $\hat f(\sigma_{12})$가 모두 $1$이면 $\hat f(\sigma_{02}) = 0$이라 양쪽이 $2$이고, 하나라도 $0$이면 양쪽이 $0$이다. 한편 $(d^1\hat e)(\sigma)$는 $(f \smile f)(\sigma)$의 류에 드는 정수이므로 $\hat f(\sigma_{01})\hat f(\sigma_{12})$와의 차가 짝수이다. 따라서
   $$
   d^1(\hat f - 2\hat e)(\sigma)
   $$
   는 $4$의 배수이다. $\hat f - 2\hat e$의 값을 법 $4$로 읽은 것을 $g$라 하면 $g \in Z^1(X; \mathbb{Z}_4)$이고 $\pi \circ g = f$이다. $b = [g]$로 두면 $\pi_*b = a$이다.

2. [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (5)의 (iii)에 의해 $a \smile a \ne 0$인 $a \in H^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$가 있다. 1에 의해 $a$는 $\pi_*$의 상에 들지 않는다.

   $X = \mathbf{M}_4$는 유한 CW 복합체와 위상동형이고([[polygon-quotients-and-their-homology|변을 붙인 다각형과 정해 준 호몰로지]]의 (1)과 (4)의 (iii)) $H_1(X; \mathbb{Z}) \cong \mathbb{Z}_4$이다([[kunneth-examples|곱공간의 호몰로지의 예]]의 (4)). $x$를 $H_1(X; \mathbb{Z})$의 생성원이라 하자. [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (i)에 의해, $N = \mathbb{Z}_4$와 $N = \mathbb{Z}_2$에서 평가 준동형
   $$
   \begin{aligned}
   &h : H^1(X; N) \\
   &\quad \to \operatorname{ModHom}_{\mathbb{Z}}(H_1(X; \mathbb{Z}), N)
   \end{aligned}
   $$
   은 동형사상이다. $a \in H^1(X; \mathbb{Z}_2)$이고 $\langle a, x \rangle = [k]$라 하자. $x$를 $[k] \in \mathbb{Z}_4$로 보내는 준동형 $H_1(X; \mathbb{Z}) \to \mathbb{Z}_4$가 있으므로 $\langle b, x \rangle = [k]$인 $b \in H^1(X; \mathbb{Z}_4)$가 있다. [[singular-cohomology|특이 코호몰로지]]의 (6)의 (ii)에 의해 $\langle \pi_*b, x \rangle = \pi([k]) = \langle a, x \rangle$이고 $h$가 단사이므로 $\pi_*b = a$이다. 1에 의해 $a \smile a = 0$이다.
:::

:::exercise[실사영평면과 원의 곱에서 1차 류의 세제곱]
계수는 $\mathbb{Z}_2$이다. $X = \mathbb{R}\mathrm{P}^2 \times \mathbb{T}$라 하고, $u \in H^1(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$는 $u \smile u \ne 0$인 류([[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (5)의 (iii)), $x \in H^1(\mathbb{T}; \mathbb{Z}_2)$는 $0$이 아닌 류라 하자.

1. $c \in H^1(X; \mathbb{Z}_2)$는 $\alpha, \beta \in \mathbb{Z}_2$로 $c = \alpha(u \times 1) + \beta(1 \times x)$의 꼴로 정확히 한 가지로 쓰임을 보여라.
2. $c \smile c \smile c$를 구하고, 이것이 $0$이 아닌 $c$를 모두 찾아라.
3. $X$는 축약가능한 열린집합 세 개로 덮이지 않음을 보여라.
:::

:::solution
$\mathbb{R}\mathrm{P}^2$와 $\mathbb{T}$는 유한 CW 복합체이다. $H_p(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$는 $p = 0, 1, 2$에서, $H_p(\mathbb{T}; \mathbb{Z}_2)$는 $p = 0, 1$에서 $1$차원이고 나머지는 영가군이다. [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (ii)에 의해 코호몰로지의 차원도 같다. $u \smile u \ne 0$이므로 $u \ne 0$이고, $\mathbb{R}\mathrm{P}^2$의 기저는 차수마다 $1$, $u$, $u^2 = u \smile u$이다. $\mathbb{T}$의 기저는 $1$, $x$이다.

1. [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)에 의해 $H^1(X; \mathbb{Z}_2)$의 기저는 $u \times 1$과 $1 \times x$이다.

2. 계수가 $\mathbb{Z}_2$이므로 곱은 교환된다(컵곱의 등급 교환성의 (5)의 (iii)). 또 $2 = 0$이고, $\alpha^2 = \alpha$, $\beta^2 = \beta$이다. $H^2(\mathbb{T}; \mathbb{Z}_2)$가 영가군이므로 $x \smile x = 0$이다. 그 항목의 (3)의 (ii)로 교차곱끼리의 곱을 계산하면
   $$
   \begin{aligned}
   c \smile c &= \alpha(u^2 \times 1) \\
   &\quad + 2\alpha\beta(u \times x) \\
   &\quad + \beta(1 \times x^2) \\
   &= \alpha(u^2 \times 1)
   \end{aligned}
   $$
   이다. $H^3(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$가 영가군이라 $u^2 \smile u = 0$이므로
   $$
   \begin{aligned}
   &c \smile c \smile c \\
   &\quad = \alpha(u^2 \times 1) \smile \alpha(u \times 1) \\
   &\qquad + \alpha(u^2 \times 1) \smile \beta(1 \times x) \\
   &\quad = \alpha\beta\,(u^2 \times x)
   \end{aligned}
   $$
   이다. $u^2 \times x$는 $H^3(X; \mathbb{Z}_2)$의 기저이므로 $0$이 아니다. 따라서 세제곱이 $0$이 아닌 $c$는 $\alpha = \beta = 1$일 때의 $u \times 1 + 1 \times x$ 하나뿐이다.

3. $X = A_1 \cup A_2 \cup A_3$이고 $A_k$가 모두 축약가능한 열린집합이라 하자. [[singular-cohomology|특이 코호몰로지]]의 (5)에 의해 $H^1(A_k; \mathbb{Z}_2)$는 영가군이므로 $c = u \times 1 + 1 \times x$에 대하여 $c|_{A_k} = 0$이다. [[relative-cup-product|상대 컵곱]]의 (4)의 (ii)에 의해 $c \smile c \smile c = 0$이어야 하는데, 이것은 2에 어긋난다.
:::

:::exercise[교차곱과 캡곱이 맞바뀔 때의 부호]
$F$가 체이고 $X$와 $Y$가 유한 CW 복합체라 하자. $0 \le p \le m$, $0 \le q \le n$이고 $a \in H^p(X; F)$, $b \in H^q(Y; F)$, $\xi \in H_m(X; F)$, $\eta \in H_n(Y; F)$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &(a \times b) \frown (\xi \times \eta) \\
   &\quad = (-1)^{p(n-q)} \\
   &\qquad (a \frown \xi) \times (b \frown \eta)
   \end{aligned}
   $$
   힌트: 양쪽을 $c \times e$꼴의 류로 평가하여라.
2. $X = Y = \mathbb{T}$이고 $\theta \in H_1(\mathbb{T}; F)$, $x \in H^1(\mathbb{T}; F)$가 $\langle x, \theta \rangle = 1$을 만족한다고 하자. $(x \times 1) \frown (\theta \times \theta)$와 $(1 \times x) \frown (\theta \times \theta)$를 구하여라.
:::

:::solution
1. $N = m + n - p - q$라 하자. 양쪽은 모두 $H_N(X \times Y; F)$의 원소이다.

   **평가로 충분하다.** $X \times Y$는 유한 CW 복합체이므로([[finite-cw-complex|유한 CW 복합체]]의 (6)) [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (ii)에 의해 $h : H^N(X \times Y; F) \to \operatorname{ModHom}_F(H_N(X \times Y; F), F)$는 동형사상이다. $H_N(X \times Y; F)$는 유한차원이므로 그 원소는 모든 선형함수에서의 값으로 정해지고, 따라서 모든 $H^N(X \times Y; F)$의 원소로 평가한 값으로 정해진다. 또 [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (2)에 의해 $H^N(X \times Y; F)$는 $c \in H^i(X; F)$, $e \in H^{N-i}(Y; F)$($0 \le i \le N$)인 $c \times e$들로 생성된다. 그러므로 이런 $c \times e$로 양쪽을 평가한 값이 같음을 보이면 된다.

   **왼쪽.** $e$의 차수를 $j = N - i$라 하자. [[cap-product|캡곱]]의 (3)과 [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (3)의 (ii)에 의해
   $$
   \begin{aligned}
   &\langle c \times e,\ (a \times b) \frown (\xi \times \eta) \rangle \\
   &= \langle (c \times e) \smile (a \times b),\ \xi \times \eta \rangle \\
   &= (-1)^{jp} \langle (c \smile a) \times (e \smile b), \\
   &\qquad\qquad\quad \xi \times \eta \rangle
   \end{aligned}
   $$
   이다. $c \smile a$의 차수는 $i + p$이다. 컵곱의 등급 교환성의 (6)에 의해 이 값은 $i + p \ne m$이면 $0$이고, $i + p = m$이면 $j = n - q$이며
   $$
   \begin{aligned}
   &(-1)^{p(n-q)} \\
   &\quad \cdot \langle c \smile a, \xi \rangle \langle e \smile b, \eta \rangle \\
   &= (-1)^{p(n-q)} \\
   &\quad \cdot \langle c, a \frown \xi \rangle \langle e, b \frown \eta \rangle
   \end{aligned}
   $$
   이다.

   **오른쪽.** $a \frown \xi$의 차수는 $m - p$이다. 다시 (6)에 의해 $\langle c \times e,\ (a \frown \xi) \times (b \frown \eta) \rangle$는 $i \ne m - p$이면 $0$이고, $i = m - p$이면 $\langle c, a \frown \xi \rangle \langle e, b \frown \eta \rangle$이다. 여기에 $(-1)^{p(n-q)}$을 곱한 것은 왼쪽의 값과 같다.

2. 점 $1 \in \mathbb{T}$의 류를 $[1]$로 쓰자. $x \frown \theta$는 $H_0(\mathbb{T}; F)$의 원소이고 캡곱의 (6)에 의해 첨가 사상의 값이 $\langle x, \theta \rangle = 1$이다. $\mathbb{T}$가 경로연결이므로 $x \frown \theta = [1]$이다([[singular-homology-and-path-components|경로 성분과 0차 특이 호몰로지]]의 (3)). 또 $1 \frown \theta = \theta$이다(캡곱의 (3)).

   $a = x$, $b = 1$이면 $p = 1$, $q = 0$, $n = 1$이므로 부호는 $-1$이고
   $$
   (x \times 1) \frown (\theta \times \theta) = -[1] \times \theta
   $$
   이다. $a = 1$, $b = x$이면 $p = 0$이므로 부호는 $1$이고
   $$
   (1 \times x) \frown (\theta \times \theta) = \theta \times [1]
   $$
   이다.
:::

:::exercise[한 류와의 캡곱이 갖는 계수의 대칭]
$F$가 체, $X$가 유한 CW 복합체이고 $\xi \in H_n(X; F)$라 하자. $0 \le p \le n$마다 $a$를 $a \frown \xi$로 보내는 선형사상을
$$
\varphi_p : H^p(X; F) \to H_{n-p}(X; F)
$$
로 쓰고, 그 상의 차원을 $r_p$라 하자.

1. $a \in H^p(X; F)$, $b \in H^{n-p}(X; F)$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\langle b, \varphi_p(a) \rangle \\
   &\quad = (-1)^{p(n-p)} \langle a, \varphi_{n-p}(b) \rangle
   \end{aligned}
   $$
2. $r_p = r_{n-p}$임을 보여라.
3. $0 \le p \le n$인 모든 $p$에서 $\varphi_p$가 단사이면, 이 $p$들에서 $\varphi_p$는 모두 동형사상임을 보여라.
4. $X = \mathbb{R}\mathrm{P}^2$, $F = \mathbb{Z}_2$이고 $\xi$가 $H_2(X; \mathbb{Z}_2)$의 $0$이 아닌 원소일 때 $r_0$, $r_1$, $r_2$를 구하여라.
:::

:::solution
1. [[cap-product|캡곱]]의 (3)과 [[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (2)에 의해
   $$
   \begin{aligned}
   &\langle b, a \frown \xi \rangle = \langle b \smile a, \xi \rangle \\
   &\quad = (-1)^{p(n-p)} \langle a \smile b, \xi \rangle \\
   &\quad = (-1)^{p(n-p)} \langle a, b \frown \xi \rangle
   \end{aligned}
   $$
   이다.

2. [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (4)의 (ii)에 의해 모든 차수에서 호몰로지와 코호몰로지는 유한차원이고 평가 준동형은 동형사상이다. $H^p(X; F)$의 기저 $a_1, \dots, a_k$와 $H^{n-p}(X; F)$의 기저 $b_1, \dots, b_l$을 잡자. $k = 0$이거나 $l = 0$이면, $H^p(X; F)$와 $H_p(X; F)$의 차원이 $k$이고 $H^{n-p}(X; F)$와 $H_{n-p}(X; F)$의 차원이 $l$이므로 $\varphi_p$와 $\varphi_{n-p}$는 모두 영가군에서 나가거나 영가군으로 들어간다. 이때 $r_p = r_{n-p} = 0$이다.

   $k, l \ge 1$이라 하자. 평가가 동형사상이므로 $y$를 $(\langle b_1, y \rangle, \dots, \langle b_l, y \rangle)$로 보내는 $H_{n-p}(X; F) \to F^l$은 단사이고, 차원이 같으므로 동형사상이다. 그러므로 $r_p$는 $(j, i)$ 성분이 $\langle b_j, \varphi_p(a_i) \rangle$인 행렬의 계수이다. 같은 까닭으로 $r_{n-p}$는 $(i, j)$ 성분이 $\langle a_i, \varphi_{n-p}(b_j) \rangle$인 행렬의 계수이다. 1에 의해 뒤의 행렬은 앞의 행렬의 전치에 $1$이나 $-1$을 곱한 것이고, 행렬과 그 전치의 계수는 같다. 따라서 $r_p = r_{n-p}$이다.

3. $\varphi_p$와 $\varphi_{n-p}$가 단사이면 $r_p = \dim_F H^p(X; F)$이고 $r_{n-p} = \dim_F H^{n-p}(X; F) = \dim_F H_{n-p}(X; F)$이다. 2에 의해 $r_p = \dim_F H_{n-p}(X; F)$이므로 $\varphi_p$는 전사이기도 하다.

4. $H^p(X; \mathbb{Z}_2)$와 $H_p(X; \mathbb{Z}_2)$는 $p = 0, 1, 2$에서 모두 $1$차원이다. $\varphi_0(1) = 1 \frown \xi = \xi \ne 0$이므로 $r_0 = 1$이고, 2에 의해 $r_2 = 1$이다.

   컵곱의 등급 교환성의 (5)의 (iii)에 의해 $u \smile u \ne 0$인 $u \in H^1(X; \mathbb{Z}_2)$가 있다. $H_2(X; \mathbb{Z}_2)$의 $0$이 아닌 원소는 $\xi$뿐이고 평가가 단사이므로 $\langle u \smile u, \xi \rangle \ne 0$이다. 캡곱의 (3)에 의해 이 값은 $\langle u, \varphi_1(u) \rangle$이므로 $\varphi_1(u) \ne 0$이고 $r_1 = 1$이다. 따라서 세 값은 모두 $1$이다.
:::
