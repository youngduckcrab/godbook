---
written_by: Claude
status: reviewed
sources:
  - ref: chen-napkin
    loc: "Excision 장, 문제 절, tex/homology/excision.tex:503–506 — 문제 '호몰로지가 같은 원환면과 쐐기공간의 곱'의 1과 같은 발상(원환면과 𝕊¹∨𝕊¹∨𝕊² 의 호몰로지가 같다는 것)"
added: 2027-01-02
---

:::exercise[4차원 원환면의 2차 류]
$\mathbb{T}^4$의 1차 류 $x_1, x_2, x_3, x_4$를 [[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 것이라 하고
$$
\omega = x_1 \smile x_2 + x_3 \smile x_4
$$
로 두자.

1. 정수 계수에서 $\omega \smile \omega$를 구하고, $\omega$는 $H^1(\mathbb{T}^4; \mathbb{Z})$의 두 원소의 컵곱이 아님을 보여라.
2. $\mathbb{Z}_2$ 계수에서는 $\omega \smile \omega = 0$임을 보여라. 그래도 $\omega$가 $H^1(\mathbb{T}^4; \mathbb{Z}_2)$의 두 원소의 컵곱이 아님을 보여라. 힌트: $\omega = a \smile b$이면 $a \smile \omega$는 무엇인가?
3. 연속함수 $f : \mathbb{T}^4 \to \mathbb{T}^2$로서 $f^*(x_1 \smile x_2) = \omega$인 것은 없음을 보여라. 계수는 $\mathbb{Z}$이다.
:::

:::solution
인용하는 번호는 그 항목의 것이다. $\smile$를 줄여 곱을 이어 쓴다. (1)의 (ii)에 의해 $x_i^2 = 0$이고 $x_ix_j = -x_jx_i$이다.

1. $2$차 류끼리는 교환되므로([[graded-commutativity-of-cup-product|컵곱의 등급 교환성]]의 (2))
   $$
   \begin{aligned}
   \omega^2 &= (x_1x_2)^2 + 2x_1x_2x_3x_4 \\
   &\quad + (x_3x_4)^2
   \end{aligned}
   $$
   이다. $(x_1x_2)^2 = -x_1^2x_2^2 = 0$이고 $(x_3x_4)^2 = 0$이므로 $\omega^2 = 2x_1x_2x_3x_4$이다. (1)의 (i)에 의해 $x_1x_2x_3x_4$는 $H^4(\mathbb{T}^4; \mathbb{Z}) \cong \mathbb{Z}$의 기저를 이루므로 $\omega^2 \ne 0$이다.

   $a, b \in H^1(\mathbb{T}^4; \mathbb{Z})$이고 $\omega = ab$라 하자. 컵곱의 등급 교환성의 (5)의 (iv)에 의해 $a^2 = 0$이므로 $\omega^2 = abab = -a^2b^2 = 0$이다. 이것은 모순이다.

2. $\mathbb{Z}_2$ 계수에서도 위의 계산은 그대로이고 $2 = 0$이므로 $\omega^2 = 0$이다. 그래서 1의 논법은 쓸 수 없다.

   $a = \sum_{i=1}^{4} \alpha_ix_i$라 하자. $\mathbb{Z}_2$ 계수에서 $x_i^2 = 0$이고 $i < j$이면 $x_ix_j + x_jx_i = 2x_ix_j = 0$이므로 $a^2 = 0$이다. $\omega = ab$이면 $a\omega = a^2b = 0$이어야 한다. 그런데 같은 번호가 두 번 나오는 항은 $0$이고 $\mathbb{Z}_2$에서는 순서를 바꾸어도 부호가 생기지 않으므로
   $$
   \begin{aligned}
   a\omega &= \alpha_1x_1x_3x_4 + \alpha_2x_2x_3x_4 \\
   &\quad + \alpha_3x_1x_2x_3 + \alpha_4x_1x_2x_4
   \end{aligned}
   $$
   이다. 네 원소는 $H^3(\mathbb{T}^4; \mathbb{Z}_2)$의 기저이므로 모든 $\alpha_i$가 $0$이고 $a = 0$이다. 그러면 $\omega = ab = 0$인데, $x_1x_2$와 $x_3x_4$는 $H^2(\mathbb{T}^4; \mathbb{Z}_2)$의 기저의 서로 다른 두 원소이므로 $\omega \ne 0$이다. 이것은 모순이다.

3. $f^*$는 컵곱을 보존하므로([[cup-product|컵곱과 코호몰로지 환]]의 (2)의 (iii)) $f^*(x_1 \smile x_2) = f^*x_1 \smile f^*x_2$는 $H^1(\mathbb{T}^4; \mathbb{Z})$의 두 원소의 컵곱이다. 1에 의해 이것은 $\omega$가 아니다.
:::

:::exercise[두 겹으로 덮는 공간의 차원]
계수는 $\mathbb{Z}_2$이고 $H^p(X) = H^p(X; \mathbb{Z}_2)$로 쓴다. $(q, \tau)$가 $X$의 이중 덮개이고 판 고르기가 있으며 $q : Y \to X$라 하자. 모든 $H^p(X)$가 유한차원이고 $p > N$이면 영가군인 정수 $N \ge 0$이 있다고 하자. $w_q$를 곱하는 $H^p(X) \to H^{p+1}(X)$의 상의 차원을 $r_p$로 쓴다.

1. 모든 $p$에서 다음을 보여라.
   $$
   \begin{aligned}
   \dim H^p(Y) &= 2\dim H^p(X) \\
   &\quad - r_{p-1} - r_p
   \end{aligned}
   $$
2. 차원에 $(-1)^p$을 곱하여 $0 \le p \le N$에서 더한 값은 $Y$에서가 $X$에서의 두 배임을 보여라.
3. $Y = X = \mathbb{T}^2$이고 $q(s, t) = (s^2, t)$, $\tau(s, t) = (-s, t)$일 때 $w_q$를 구하고, 1의 식을 확인하여라. 또 $H^1(Y)$의 원소마다 $q_!$의 값을 구하여라.
:::

:::solution
인용하는 번호는 [[double-cover-cohomology-sequence|이중 덮개의 코호몰로지 완전열]]의 것이다.

1. (4)의 완전열에서 $q^* : H^p(X) \to H^p(Y)$의 핵은 $w_q$를 곱하는 $H^{p-1}(X) \to H^p(X)$의 상이므로, $q^*$의 상의 차원은 $\dim H^p(X) - r_{p-1}$이다. $q^*$의 상은 $q_! : H^p(Y) \to H^p(X)$의 핵이고, $q_!$의 상은 $w_q$를 곱하는 $H^p(X) \to H^{p+1}(X)$의 핵이므로 차원이 $\dim H^p(X) - r_p$이다. 핵과 상이 유한차원이므로 $H^p(Y)$도 유한차원이고 그 차원은 둘의 합이다.

2. $H^{-1}(X)$가 영가군이므로 $r_{-1} = 0$이고, $H^{N+1}(X)$가 영가군이므로 $r_N = 0$이다. 그러므로
   $$
   \begin{aligned}
   &\sum_{p=0}^{N} (-1)^p (r_{p-1} + r_p) \\
   &\quad = r_{-1} + (-1)^N r_N = 0
   \end{aligned}
   $$
   이다. $0 \le p \le N - 1$인 $r_p$는 $(-1)^{p+1}$과 $(-1)^p$을 곱하여 한 번씩 나와 지워지기 때문이다. 1의 식에 $(-1)^p$을 곱하여 더하면 결론이 나온다.

3. 편각을 $[0, 2\pi)$에서 잡아 $s$의 편각이 $\pi$보다 작으면 $\lambda(s, t) = 1$, 아니면 $0$으로 두면 판 고르기이다.

   $w_q = \alpha x_1 + \beta x_2$라 하자. $t$를 $(1, t)$로 보내는 $\iota_2 : \mathbb{T} \to X$는 $t$를 $(1, t) \in Y$로 보내는 들어올림을 가지므로 (6)에 의해 $\iota_2^*w_q = 0$이다. $\operatorname{pr}_1 \circ \iota_2$는 상수함수이고 $\operatorname{pr}_2 \circ \iota_2$는 항등함수이므로 $\iota_2^*x_1 = 0$이고 $\iota_2^*x_2 = x \ne 0$이다. 따라서 $\beta = 0$이다. $Y$는 경로연결이므로 (3)의 (iii)에 의해 $w_q \ne 0$이고, $w_q = x_1$이다.

   [[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 (1)에 의해 $H^0(X)$, $H^1(X)$, $H^2(X)$의 기저는 차례로 $1$; $x_1, x_2$; $x_1 \smile x_2$이다. $x_1$을 곱하면 $1$은 $x_1$로, $x_1$은 $0$으로, $x_2$는 $x_1 \smile x_2$로 가므로 $r_0 = r_1 = 1$이고 $r_2 = 0$이다. 1의 식은
   $$
   \begin{aligned}
   p = 0 &: \ 2 - 0 - 1 = 1, \\
   p = 1 &: \ 4 - 1 - 1 = 2, \\
   p = 2 &: \ 2 - 1 - 0 = 1
   \end{aligned}
   $$
   을 주고, $Y = \mathbb{T}^2$의 차원과 같다.

   $\operatorname{pr}_2 \circ q = \operatorname{pr}_2$이므로 $q^*x_2 = x_2$이고, (3)의 (i)에 의해 $q^*x_1 = q^*w_q = 0$이다. 따라서 $1$차에서 $q_!$의 핵은 $\{0, x_2\}$이다. $q_!$의 상은 $x_1$을 곱하는 $H^1(X) \to H^2(X)$의 핵 $\{0, x_1\}$이다. 그러므로 $H^1(Y)$에서
   $$
   \begin{aligned}
   q_!(0) &= q_!(x_2) = 0, \\
   q_!(x_1) &= q_!(x_1 + x_2) = x_1
   \end{aligned}
   $$
   이다.
:::

:::exercise[𝕊² × 𝕊² 의 자기사상]
계수는 $\mathbb{Z}$이고 $s, t \in H^2(\mathbb{S}^2 \times \mathbb{S}^2; \mathbb{Z})$는 [[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 (2)의 류이다. 연속함수 $f : \mathbb{S}^2 \times \mathbb{S}^2 \to \mathbb{S}^2 \times \mathbb{S}^2$에 대하여
$$
\begin{aligned}
f^*s &= \alpha s + \beta t, \\
f^*t &= \gamma s + \delta t
\end{aligned}
$$
라 하자.

1. $\alpha\beta = 0$이고 $\gamma\delta = 0$이며 $f^*(s \smile t) = (\alpha\delta + \beta\gamma)\, s \smile t$임을 보여라.
2. 거꾸로 $\alpha\beta = 0$, $\gamma\delta = 0$인 정수 $\alpha, \beta, \gamma, \delta$는 모두 어떤 $f$에서 나옴을 보여라.
3. $f$가 호모토피 동치사상이면 $(\alpha, \beta, \gamma, \delta)$는 몇 가지가 가능한가? 같은 질문을 $\mathbb{T}^2$의 $H^1$에 대하여 하면 답이 어떻게 달라지는가?
:::

:::solution
1. 그 항목의 (2)의 (ii)에 의해 $s \smile s = 0$이므로 $f^*s \smile f^*s = 0$이다. (2)의 (iii)에서 $p = 2$로 두면 이것은 $2\alpha\beta\, s \smile t$이다. $s \smile t$는 $H^4(\mathbb{S}^2 \times \mathbb{S}^2; \mathbb{Z})$의 기저를 이루므로 $\alpha\beta = 0$이다. $t$에서 시작하면 $\gamma\delta = 0$이다. 또 $t \smile s = s \smile t$이므로
   $$
   \begin{aligned}
   &f^*(s \smile t) \\
   &\quad = (\alpha s + \beta t) \smile (\gamma s + \delta t) \\
   &\quad = (\alpha\delta + \beta\gamma)\, s \smile t
   \end{aligned}
   $$
   이다.

2. 정수 $d$마다 사상도가 $d$인 $g_d : \mathbb{S}^2 \to \mathbb{S}^2$가 있다([[local-degree-computations|국소 차수의 계산과 모든 정수의 사상도]]의 (4)). [[singular-homology-of-sphere-maps|사상도와 특이 호몰로지]]의 (2)에 의해 $\langle g_d^*u_2, \zeta_2 \rangle = \langle u_2, d\zeta_2 \rangle = d$이고, $u_2$가 $H^2(\mathbb{S}^2; \mathbb{Z})$의 기저를 이루며 $\langle u_2, \zeta_2 \rangle = 1$이므로 $g_d^*u_2 = d\,u_2$이다.

   $\alpha\beta = 0$이므로 $\alpha$와 $\beta$ 가운데 하나는 $0$이다. $\beta = 0$이면 $f_1(y, z) = g_\alpha(y)$, $\beta \ne 0$이면 $\alpha = 0$이므로 $f_1(y, z) = g_\beta(z)$로 두자. $s = \operatorname{pr}_1^*u_2$, $t = \operatorname{pr}_2^*u_2$이므로 앞의 경우 $f_1^*u_2 = \operatorname{pr}_1^*(\alpha u_2) = \alpha s$이고, 뒤의 경우 $f_1^*u_2 = \beta t$이다. 어느 경우에나 $f_1^*u_2 = \alpha s + \beta t$이다. 같은 방법으로 $f_2^*u_2 = \gamma s + \delta t$인 $f_2$를 만들고 $f = (f_1, f_2)$로 두면 $f^*s = (\operatorname{pr}_1 \circ f)^*u_2 = f_1^*u_2$, $f^*t = f_2^*u_2$이다.

3. $f$가 호모토피 동치사상이면 $f^*$는 $H^4$에서 동형사상이므로 $\alpha\delta + \beta\gamma = \pm 1$이다. $\alpha\delta$와 $\beta\gamma$의 곱은 $\alpha\beta\gamma\delta = 0$이므로 하나는 $0$이고 다른 하나는 $\pm 1$이다. $\alpha\delta = \pm 1$이면 $\alpha, \delta \in \{1, -1\}$이고 $\alpha\beta = \gamma\delta = 0$에서 $\beta = \gamma = 0$이다. $\beta\gamma = \pm 1$이면 $\beta, \gamma \in \{1, -1\}$이고 $\alpha = \delta = 0$이다. 그러므로 많아야 여덟 가지이다. 여덟 가지는 모두 실제로 나온다. $\mathbb{S}^2$의 항등함수와 좌표 하나의 부호를 바꾸는 반사는 사상도가 $1$과 $-1$인 위상동형사상이므로([[degree-of-reflections-and-antipodal-map|반사와 대척 사상의 사상도]]), 2에서 $g_1$과 $g_{-1}$을 이 둘로 잡으면 $f$도 위상동형사상이다.

   $\mathbb{T}^2$에서는 1차 류의 제곱이 $0$이라는 것이 아무 조건도 주지 않는다. 그 항목의 (2)의 (iii)에서 $p = 1$이면 계수가 $1 + (-1) = 0$이기 때문이다. 정수 $k$마다
   $$
   f(t_1, t_2) = (t_1t_2^k,\ t_2)
   $$
   는 $(t_1, t_2)$를 $(t_1t_2^{-k}, t_2)$로 보내는 역함수를 갖는 위상동형사상이고, (5)의 (i)에 의해 $f^*x_1 = x_1 + kx_2$, $f^*x_2 = x_2$이다. 따라서 가능한 것이 무한히 많다.
:::

:::exercise[호몰로지가 같은 원환면과 쐐기공간의 곱]
구면과 원마다 점을 하나 정해 만든 $W = (\mathbb{S}^1 \vee \mathbb{S}^1) \vee \mathbb{S}^2$에 대하여 $Z = W \times \mathbb{T}$라 하자.

1. 모든 $n$에서 $H_n(Z; \mathbb{Z}) \cong H_n(\mathbb{T}^3; \mathbb{Z})$임을 보여라.
2. $H^1(Z; \mathbb{Z})$의 세 원소의 컵곱은 늘 $0$임을 보여라.
3. $Z$와 $\mathbb{T}^3$은 호모토피 동치가 아님을 보여라.
:::

:::solution
1. [[cohomology-rings-of-tori-and-sphere-products|원환면과 구면의 곱의 코호몰로지 환]]의 (3)의 (ii)에서 $p = q = 1$로 두면 모든 $k$에서 $H_k(W; \mathbb{Z}) \cong H_k(\mathbb{S}^1 \times \mathbb{S}^1; \mathbb{Z})$이다. $\mathbb{S}^1$과 $\mathbb{T}$는 위상동형이므로 오른쪽은 $H_k(\mathbb{T}^2; \mathbb{Z})$와 동형이다. $H_q(\mathbb{T}; \mathbb{Z})$는 모두 꼬임 없는 가군이므로 [[kunneth-theorem-for-spaces|곱공간의 퀴네트 정리]]의 (4)의 (i)에 의해
   $$
   \begin{aligned}
   &H_n(Z; \mathbb{Z}) \\
   &\cong \bigoplus_{p=0}^{n} \bigl(H_p(W; \mathbb{Z}) \\
   &\qquad \otimes_{\mathbb{Z}} H_{n-p}(\mathbb{T}; \mathbb{Z})\bigr) \\
   &\cong \bigoplus_{p=0}^{n} \bigl(H_p(\mathbb{T}^2; \mathbb{Z}) \\
   &\qquad \otimes_{\mathbb{Z}} H_{n-p}(\mathbb{T}; \mathbb{Z})\bigr) \\
   &\cong H_n(\mathbb{T}^2 \times \mathbb{T}; \mathbb{Z})
   \end{aligned}
   $$
   이고 $\mathbb{T}^2 \times \mathbb{T} = \mathbb{T}^3$이다.

2. $W$는 유한 CW 복합체이고((3)의 (i)) $H^q(\mathbb{T}; \mathbb{Z})$는 $q = 0$에서 $1$, $q = 1$에서 $x$를 기저로 가지며 나머지는 영가군이다. [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (2)에 의해 $H^1(Z; \mathbb{Z})$의 원소는 $a \in H^1(W; \mathbb{Z})$와 $v \in H^0(W; \mathbb{Z})$로 $a \times 1 + v \times x$의 꼴이다. $W$는 경로연결이므로 $v$는 $1$의 정수배이다.

   세 원소의 곱을 쌍선형으로 펼치면 각 항은 $a \times 1$ 꼴과 $1 \times x$ 꼴 가운데에서 고른 세 인자의 곱의 정수배이고, 한 꼴이 두 번 이상 나온다. $1$차 류는 부호만 바꾸며 자리를 바꿀 수 있으므로 같은 꼴의 두 인자를 이웃하게 할 수 있다. 그런데 $\operatorname{pr}_1$과 $\operatorname{pr}_2$로 당긴 류이므로
   $$
   \begin{aligned}
   &(a \times 1) \smile (a' \times 1) \\
   &\quad = (a \smile a') \times 1, \\
   &(1 \times x) \smile (1 \times x) \\
   &\quad = 1 \times (x \smile x)
   \end{aligned}
   $$
   이고, 앞의 것은 (3)의 (ii)에 의해 $H^*(W; \mathbb{Z})$에서 양의 차수의 두 원소의 곱이 $0$이므로 $0$, 뒤의 것은 $H^2(\mathbb{T}; \mathbb{Z})$가 영가군이므로 $0$이다. 따라서 모든 항이 $0$이다.

3. $g : \mathbb{T}^3 \to Z$가 호모토피 동치사상이라 하자. $g^*$는 컵곱을 보존하는 전단사이므로([[cup-product|컵곱과 코호몰로지 환]]의 (3)) $x_i = g^*a_i$인 $a_i \in H^1(Z; \mathbb{Z})$가 있다. 2에 의해
   $$
   \begin{aligned}
   &x_1 \smile x_2 \smile x_3 \\
   &\quad = g^*(a_1 \smile a_2 \smile a_3) = 0
   \end{aligned}
   $$
   이다. 그러나 이것은 $H^3(\mathbb{T}^3; \mathbb{Z})$의 기저를 이루므로 $0$이 아니다. 따라서 그런 $g$는 없다.
:::

:::exercise[실사영공간에서 두 실사영공간의 곱으로]
계수는 $\mathbb{Z}_2$이다. $1 \le a < n$이고 $b \ge 1$이며 $f : \mathbb{R}\mathrm{P}^n \to \mathbb{R}\mathrm{P}^a \times \mathbb{R}\mathrm{P}^b$가 연속함수라 하자.

1. $i \ge 1$, $j \ge 0$이면 $f^*(w_a^i \times w_b^j) = 0$임을 보여라.
2. $(q_a \times i) \circ h = f$인 연속함수 $h : \mathbb{R}\mathrm{P}^n \to \mathbb{S}^a \times \mathbb{R}\mathrm{P}^b$가 있음을 보여라. 여기서 $i$는 $\mathbb{R}\mathrm{P}^b$의 항등함수이다.
3. $b < n$이기도 하면 모든 $p \ge 1$에서 $f^*$가 $p$차 코호몰로지에서 $0$이고 $(q_a \times q_b) \circ h = f$인 연속함수 $h : \mathbb{R}\mathrm{P}^n \to \mathbb{S}^a \times \mathbb{S}^b$가 있음을 보여라.
4. $b \ge n$이면 3의 두 결론이 모두 거짓인 $f$가 있음을 보여라.
:::

:::solution
$f_1 = \operatorname{pr}_1 \circ f$, $f_2 = \operatorname{pr}_2 \circ f$라 하자. $u \in H^i(\mathbb{R}\mathrm{P}^a; \mathbb{Z}_2)$, $v \in H^j(\mathbb{R}\mathrm{P}^b; \mathbb{Z}_2)$이면 교차곱의 정의와 [[cup-product|컵곱과 코호몰로지 환]]의 (2)의 (iii)에 의해
$$
f^*(u \times v) = f_1^*u \smile f_2^*v
$$
이다.

1. $n > a$이므로 [[odd-maps-and-projective-spaces|홀사상과 실사영공간의 류]]의 (4)의 (ii)에 의해 $i \ge 1$이면 $f_1^*(w_a^i) = 0$이다. 위의 식에서 $f^*(w_a^i \times w_b^j) = 0$이다.

2. 같은 (4)의 (ii)에 의해 $q_a \circ h_1 = f_1$인 연속함수 $h_1 : \mathbb{R}\mathrm{P}^n \to \mathbb{S}^a$가 있다. $h = (h_1, f_2)$로 두면 $(q_a \times i) \circ h = (f_1, f_2) = f$이다.

3. $n > b$이므로 $j \ge 1$이면 $f_2^*(w_b^j) = 0$이고, $i + j \ge 1$인 모든 $i$, $j$에서 $f^*(w_a^i \times w_b^j) = 0$이다. 실사영공간은 유한 CW 복합체이므로 [[cohomology-ring-of-real-projective-space|실사영공간의 법 2 코호몰로지 환]]의 (1)과 [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)에 의해 $i + j = p$인 $w_a^i \times w_b^j$($0 \le i \le a$, $0 \le j \le b$)가 $H^p(\mathbb{R}\mathrm{P}^a \times \mathbb{R}\mathrm{P}^b; \mathbb{Z}_2)$의 기저이다. 따라서 $p \ge 1$이면 $p$차의 $f^*$는 $0$이다. $q_b \circ h_2 = f_2$인 $h_2 : \mathbb{R}\mathrm{P}^n \to \mathbb{S}^b$도 있으므로 $h = (h_1, h_2)$로 두면 된다.

4. $x_0 \in \mathbb{R}\mathrm{P}^a$를 하나 잡고 $f(y) = (x_0, j(y))$라 하자. $j : \mathbb{R}\mathrm{P}^n \to \mathbb{R}\mathrm{P}^b$는 뒤에 $0$을 채우는 함수이고 $n = b$이면 항등함수이다. 실사영공간의 법 2 코호몰로지 환의 (2)에 의해
   $$
   f^*(1 \times w_b) = j^*w_b = w_n
   $$
   이고 $n \ge 1$이므로 $w_n \ne 0$이다. 첫 결론이 거짓이다. 3의 $h = (h_1, h_2)$가 있다면 $q_b \circ h_2 = j$이다. 그러면 홀사상과 실사영공간의 류의 (4)의 (i)에 의해 $j^*w_b = 0$이어야 하므로 모순이다.
:::

:::exercise[5차원 둘의 쌍선형사상]
영인자 없는 쌍선형사상 $\mathbb{R}^5 \times \mathbb{R}^5 \to \mathbb{R}^n$이 있는 가장 작은 $n$이 $8$임을 다음 순서로 보여라.

1. $n \le 7$이면 없음을 보여라.
2. $\mathbf{H}$를 [[quaternion|사원수]] 전체라 하자. $a, c \in \mathbf{H}$와 실수 $s$, $t$에 대하여
   $$
   \begin{aligned}
   &\mu((a, s), (c, t)) \\
   &\quad = (ac - ts\mathbf{1},\ ta + sc^*)
   \end{aligned}
   $$
   라 하자. $\mu((a, s), (c, t)) = (A, B)$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &|A|^2 + |B|^2 \\
   &\quad = (|a|^2 + s^2)(|c|^2 + t^2)
   \end{aligned}
   $$
3. 결론을 말하여라.
:::

:::solution
1. [[nonsingular-bilinear-maps|영인자 없는 쌍선형사상과 이항계수의 홀짝]]의 (1)에서 $r = s = 5$로 둔다. 먼저 $n \ge 5$이어야 한다. 그리고 $n - 5 < k < 5$이고 $0 \le k \le n$인 모든 $k$에서 $C(n, k)$가 짝수여야 한다. 그런데
   - $n = 5$, $k = 1$이면 $0 < 1 < 5$이고 $C(5, 1) = 5$,
   - $n = 6$, $k = 2$이면 $1 < 2 < 5$이고 $C(6, 2) = 15$,
   - $n = 7$, $k = 3$이면 $2 < 3 < 5$이고 $C(7, 3) = 35$

   로 모두 홀수이다. 따라서 $n \le 7$이면 없다.

2. 사원수의 (5)에 의해 $|q|^2\mathbf{1} = qq^* = q^*q$이고 $(pq)^* = q^*p^*$, $(q^*)^* = q$이다. $s$, $t$는 실수이므로
   $$
   \begin{aligned}
   AA^* &= (ac - ts\mathbf{1}) \\
   &\quad \cdot (c^*a^* - ts\mathbf{1}) \\
   &= |a|^2|c|^2\mathbf{1} \\
   &\quad - ts(ac + c^*a^*) + t^2s^2\mathbf{1}, \\
   BB^* &= (ta + sc^*)(ta^* + sc) \\
   &= t^2|a|^2\mathbf{1} \\
   &\quad + ts(ac + c^*a^*) \\
   &\quad + s^2|c|^2\mathbf{1}
   \end{aligned}
   $$
   이다. 첫 식에서 $acc^*a^* = |c|^2aa^* = |a|^2|c|^2\mathbf{1}$을 썼다. 두 식을 더하면 가운데의 항이 지워지고
   $$
   \begin{aligned}
   &|A|^2 + |B|^2 \\
   &\quad = |a|^2|c|^2 + t^2s^2 \\
   &\qquad + t^2|a|^2 + s^2|c|^2 \\
   &\quad = (|a|^2 + s^2)(|c|^2 + t^2)
   \end{aligned}
   $$
   이다.

3. $\mathbf{H}$는 실수 위의 $4$차원 벡터공간이므로(사원수의 (2)) 기저 $\mathbf{1}, \mathbf{i}, \mathbf{j}, \mathbf{k}$로 $\mathbf{H} \times \mathbb{R}$를 $\mathbb{R}^5$, $\mathbf{H} \times \mathbf{H}$를 $\mathbb{R}^8$로 본다. 사원수의 곱은 실수 위에서 쌍선형이고 켤레는 실수 위에서 선형이므로 $\mu : \mathbb{R}^5 \times \mathbb{R}^5 \to \mathbb{R}^8$은 쌍선형이다. $(a, s) \ne 0$이고 $(c, t) \ne 0$이면 $|a|^2 + s^2 > 0$이고 $|c|^2 + t^2 > 0$이므로((5)의 (i)) 2에 의해 $\mu$의 값은 $0$이 아니다. 곧 $\mu$에 영인자가 없다. 1과 합치면 가장 작은 $n$은 $8$이다.
:::

:::exercise[실사영공간의 곱을 덮는 조각의 수]
1. $m, n \ge 1$이라 하자. $X = \mathbb{R}\mathrm{P}^m \times \mathbb{R}\mathrm{P}^n$의 $\mathbb{Z}_2$ 계수 컵 길이는 $m + n$이고, $X$는 $X$ 안에서 축약되는 열린집합 $m + n$개로는 덮이지 않음을 보여라.
2. $X = \mathbb{R}\mathrm{P}^2 \times \mathbb{R}\mathrm{P}^2$의 $\mathbb{Z}$ 계수 컵 길이를 구하고, 정수 계수의 컵 길이만으로 알 수 있는 조각의 수의 하한을 1의 것과 견주어라.
:::

:::solution
1. 실사영공간은 유한 CW 복합체이고 [[cohomology-ring-of-real-projective-space|실사영공간의 법 2 코호몰로지 환]]의 (1)에 의해 $w_m^i$($0 \le i \le m$)와 $w_n^j$($0 \le j \le n$)가 기저이다. $u = w_m \times 1$, $v = 1 \times w_n$이라 하면
   $$
   u^m \smile v^n = w_m^m \times w_n^n
   $$
   이고, 이것은 [[cohomology-ring-of-a-product|곱공간의 코호몰로지 환]]의 (4)의 (ii)에 의해 $H^{m+n}(X; \mathbb{Z}_2)$의 기저의 원소이므로 $0$이 아니다. 따라서 양의 차수의 원소 $m + n$개의 곱 가운데 $0$이 아닌 것이 있다. 같은 (ii)에 의해 차수가 $m + n$보다 큰 코호몰로지는 영가군이므로 차수가 양수인 원소 $m + n + 1$개의 곱은 $0$이다. 컵 길이는 $m + n$이다.

   $X$가 $X$ 안에서 축약되는 열린집합 $m + n$개로 덮이면 [[cup-length-and-contractible-covers|컵 길이와 축약되는 덮개의 수]]의 (1)에서 $k = m + n - 1$이므로 컵 길이가 $m + n - 1$ 이하여야 한다. 이것은 모순이다.

2. [[kunneth-examples|곱공간의 호몰로지의 예]]의 (4)의 (i)에서 $m = m' = 2$로 두면 $H_n(X; \mathbb{Z})$는 $n = 0, 1, 2, 3$에서 $\mathbb{Z}$, $\mathbb{Z}_2 \oplus \mathbb{Z}_2$, $\mathbb{Z}_2$, $\mathbb{Z}_2$이고 나머지는 영가군이다. $X$는 유한 CW 복합체이므로 [[universal-coefficient-theorem-for-cohomology|코호몰로지의 보편 계수 정리]]의 (5)에 의해 $H^1(X; \mathbb{Z})$는 영가군이고
   $$
   \begin{aligned}
   H^2(X; \mathbb{Z}) &\cong \mathbb{Z}_2 \oplus \mathbb{Z}_2, \\
   H^3(X; \mathbb{Z}) &\cong \mathbb{Z}_2, \\
   H^4(X; \mathbb{Z}) &\cong \mathbb{Z}_2
   \end{aligned}
   $$
   이며 $p \ge 5$이면 영가군이다. 양의 차수의 $0$이 아닌 원소는 차수가 $2$ 이상이므로, 그런 원소 셋의 곱은 차수가 $6$ 이상이어서 $0$이다. 컵 길이는 $2$ 이하이다.

   컵 길이가 $2$임을 보이자. $H^2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}) \cong \mathbb{Z}_2$의 $0$이 아닌 원소를 $z$라 하고 법 $2$로 읽는 준동형을 $\pi : \mathbb{Z} \to \mathbb{Z}_2$라 하자. $\pi_*z \ne 0$이다. $z = [g]$이고 $\pi \circ g = d^1e$라 하면, $e$의 값을 $0$과 $1$로 읽은 정수 코사슬 $\hat e$에 대하여 $g - d^1\hat e = 2g'$인 $g' \in C^2(\mathbb{R}\mathrm{P}^2; \mathbb{Z})$가 있다. $2\,d^2g' = 0$이므로 $g'$은 코사이클이고 $z = 2[g'] = 0$이 되어 모순이기 때문이다. $H^2(\mathbb{R}\mathrm{P}^2; \mathbb{Z}_2)$의 $0$이 아닌 원소는 $w_2^2$뿐이므로 $\pi_*z = w_2^2$이다. $\pi$가 환 준동형이므로 값을 법 $2$로 읽는 것은 컵곱과 맞바뀌고
   $$
   \pi_*(z \times z) = w_2^2 \times w_2^2 \ne 0
   $$
   이다. 따라서 $z \times z = (z \times 1) \smile (1 \times z) \ne 0$이고 $\mathbb{Z}$ 계수 컵 길이는 $2$이다.

   컵 길이와 축약되는 덮개의 수의 (1)에 의해 정수 계수에서 아는 것은 $X$ 안에서 축약되는 열린집합이 셋 이상 필요하다는 것이다. 1에서는 다섯 이상 필요하다는 것을 안다. 같은 공간이라도 계수를 어떻게 고르느냐에 따라 얻는 하한이 다르다.
:::
