---
title: 짝수 차원의 파동방정식
title_en: The Wave Equation in Even Dimensions
aliases: [짝수 차원의 초깃값 문제의 해, 4차원의 파동방정식, wave equation in even space dimensions]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L15", "35C15"]
level: grad
summary: 공간의 차원이 짝수일 때 파동방정식의 초깃값 문제의 해를 공 위의 가중 적분과 그 도함수로 적는다. 한 차원 위의 홀수 차원 공식에서 내려와 얻는다. 공 안에서 출발한 파동의 꼬리를 정확한 식으로 적어, 짝수 차원에서는 언제나 꼬리가 남는다는 것과 그 부호를 안다.
requires: [wave-equation-in-odd-dimensions, method-of-descent, wave-equation-in-the-plane, wave-equation-in-several-dimensions, finite-propagation-speed-of-waves, spherical-mean-in-rn, volume-of-the-n-ball, integral-on-an-open-set, parameter-integrals-over-open-sets, change-of-variables-on-open-sets, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, open-ball, rn-identifications-and-concatenation, norm-in-inner-product-space, real-power]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Even Dimensional Space 절, 정리는 wave_equ_Rn.tex:971–988, 증명은 990–1050, n = 2 의 식은 1058–1067; Huygens Principle 절의 짝수 차원 부분은 1084–1098"
    checked: original
    note: "공식, 자료의 조건 f ∈ C^{(n+4)/2}, g ∈ C^{(n+2)/2}, 한 차원 위에서 내려오는 방법은 출처의 것이다. 출처는 반구를 그래프로 보고 면적분을 공 위의 적분으로 고친다. 이 사이트는 그 일을 구면 위의 평균의 하강법에 맡긴다. Huygens Principle 절은 짝수 차원에서 파동이 지나간 뒤에도 공의 안쪽 자료가 값에 들어온다는 것을 말로 설명한다. 그것을 적은 (4)의 식과 극한은 이 사이트에서 썼다."
  - ref: miao-zheng-nonlinear-wave-dynamics
    loc: "1.3절, Lemma 1.8 의 (i)의 식 (1.17), p.6"
    checked: original
    note: "짝수 차원에서 처음 속도의 몫을 적은 식을 견주었다. 출처의 식은 무게 (c²t² − ‖y − x‖²)^{−1/2} 가 빠진 꼴로 적혀 있어 이 항목의 식과 다르다. 이 항목의 식은 n = 2 의 푸아송 공식과 맞고, 대입해서 확인된다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k$는 자연수이고 공간의 차원은 $n = 2k$이다. $c$는 양의 실수이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]]의 것이다. 연산 $T_k$, $\mathsf{D}$와 수 $b_k = 1 \cdot 3 \cdots (2k - 1)$은 [[wave-equation-in-odd-dimensions|홀수 차원의 파동방정식]]의 것이고, 그 항목에서 공간의 차원은 $2k + 1 = n + 1$이다. $\kappa_n$은 [[volume-of-the-n-ball|n차원 공의 부피]], $D$는 $\mathbb{R}^n$의 [[open-ball|열린 공]] $B(0, 1)$이고, 적분은 절대적분가능한 함수의 [[integral-on-an-open-set|열린집합 위의 적분]]이다.

연속함수 $\varphi : \mathbb{R}^n \to \mathbb{R}$에 대하여
$$
\begin{aligned}
&N_\varphi(x, t) \\
&\ = \frac{2}{(n + 1)\kappa_{n+1}}\int_D \frac{\varphi(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz
\end{aligned}
$$
로 둔다.

1. (**한 차원 위의 구면 평균**) $\varphi^{\uparrow}(x \frown y) = \varphi(x)$로 정한 $\mathbb{R}^{n+1}$의 함수를 $\varphi^{\uparrow}$라 하면, 모든 $x \in \mathbb{R}^n$과 실수 $y$, $t$에서
   $$
   \begin{aligned}
   &N_\varphi(x, t) \\
   &\ = \mathsf{m}\bigl(\varphi^{\uparrow}(x \frown y + ct\omega)\bigr)
   \end{aligned}
   $$
   이다. $\mathsf{m}$은 $\omega \in \mathbb{S}^n$에 대한 [[spherical-mean-in-rn|평균]]이다. $\varphi$가 [[k-times-continuously-differentiable|m번 연속미분가능]]하면($m$은 $0$ 이상인 정수) $N_\varphi$도 $\mathbb{R}^n \times \mathbb{R}$에서 그렇다.
2. (**짝수 차원의 공식**) $f : \mathbb{R}^n \to \mathbb{R}$가 $k + 2$번, $g : \mathbb{R}^n \to \mathbb{R}$가 $k + 1$번 연속미분가능하면, $\mathbb{R}^n \times \mathbb{R}$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \frac{1}{b_k}\bigl(\partial_t(T_kN_f) + T_kN_g\bigr)(x, t)
   \end{aligned}
   $$
   로 정한 $u$는 초깃값이 $f$, $g$인 파동방정식 $\partial_t\partial_tu = c^2\operatorname{lap} u$의 해이다. 이런 해는 하나뿐이다.
3. (낮은 차원) $\frac{2}{(n+1)\kappa_{n+1}}$는 $n = 2$일 때 $\frac{1}{2\pi}$이고 $n = 4$일 때 $\frac{3}{4\pi^2}$이다. $n = 2$이면 (2)는 [[wave-equation-in-the-plane|푸아송 공식]]이고, $n = 4$이면
   $$
   \begin{aligned}
   u &= \partial_t\Bigl(tN_f + \frac{t^2}{3}\,\partial_tN_f\Bigr) \\
   &\quad + tN_g + \frac{t^2}{3}\,\partial_tN_g
   \end{aligned}
   $$
   이다.
4. (**공의 안쪽도 들어온다**) $f = 0$이고 $g : \mathbb{R}^n \to \mathbb{R}$가 $k + 1$번 연속미분가능하며, $R > 0$이고 $\lVert x \rVert > R$인 모든 $x$에서 $g(x) = 0$이라 하자. $u$는 (2)의 해이다.
   - (i) $ct > \lVert x \rVert + R$이면
     $$
     \begin{aligned}
     &u(x, t) = \frac{(-1)^{k-1}A_n}{c} \\
     &\ \cdot \int_{B(0,R)} \tfrac{g(y)\,dy}{(c^2t^2 - \lVert x - y \rVert^2)^{(n-1)/2}}, \\
     &A_n = \frac{2}{(n-1)(n+1)\kappa_{n+1}}
     \end{aligned}
     $$
     이다.
   - (ii) 모든 $x \in \mathbb{R}^n$에서
     $$
     \begin{aligned}
     &\lim_{t \to \infty} t^{n-1}u(x, t) \\
     &\ = \frac{(-1)^{k-1}A_n}{c^n}\int_{\mathbb{R}^n} g
     \end{aligned}
     $$
     이다. 따라서 $\int g \ne 0$이면 $x$마다 어떤 $t_0$이 있어 $t > t_0$인 모든 $t$에서 $u(x, t) \ne 0$이다.
:::

:::english
Let $k$ be a natural number, let the space dimension be $n = 2k$, and let $c > 0$. The operation $T_k$ and the number $b_k = 1 \cdot 3 \cdots (2k - 1)$ are those of the entry on odd dimensions, where the space dimension is $2k + 1 = n + 1$. Let $\kappa_n$ be the volume of the unit ball, $D = B(0, 1) \subseteq \mathbb{R}^n$, and for continuous $\varphi$ let $N_\varphi(x, t) = \frac{2}{(n + 1)\kappa_{n+1}}\int_D \frac{\varphi(x + ctz)}{\sqrt{1 - \lVert z \rVert^2}}\,dz$.

1. (**A spherical mean one dimension up**) With $\varphi^{\uparrow}(x \frown y) = \varphi(x)$ one has $N_\varphi(x, t) = \mathsf{m}(\varphi^{\uparrow}(x \frown y + ct\omega))$ for all $x \in \mathbb{R}^n$ and real $y$, $t$, the mean being over $\omega \in \mathbb{S}^n$. If $\varphi$ is $m$ times continuously differentiable ($m \ge 0$), so is $N_\varphi$ on $\mathbb{R}^n \times \mathbb{R}$.
2. (**The formula in even dimensions**) If $f$ is $k + 2$ times and $g$ is $k + 1$ times continuously differentiable, then $u = \frac{1}{b_k}\bigl(\partial_t(T_kN_f) + T_kN_g\bigr)$ is the only solution on $\mathbb{R}^n \times \mathbb{R}$ of $\partial_t\partial_tu = c^2\operatorname{lap} u$ with initial data $f$, $g$.
3. (Low dimensions) The constant $\frac{2}{(n+1)\kappa_{n+1}}$ is $\frac{1}{2\pi}$ for $n = 2$ and $\frac{3}{4\pi^2}$ for $n = 4$. For $n = 2$, (2) is Poisson's formula; for $n = 4$, $u = \partial_t\bigl(tN_f + \frac{t^2}{3}\partial_tN_f\bigr) + tN_g + \frac{t^2}{3}\partial_tN_g$.
4. (**The inside of the ball counts**) Let $f = 0$, let $g$ be $k + 1$ times continuously differentiable and $g(x) = 0$ for $\lVert x \rVert > R$, where $R > 0$, and let $u$ be the solution in (2). Put $A_n = \frac{2}{(n-1)(n+1)\kappa_{n+1}}$. (i) If $ct > \lVert x \rVert + R$, then $u(x, t) = \frac{(-1)^{k-1}A_n}{c}\int_{B(0,R)} g(y)\,(c^2t^2 - \lVert x - y \rVert^2)^{-(n-1)/2}\,dy$. (ii) For every $x$, $\lim_{t \to \infty} t^{n-1}u(x, t) = \frac{(-1)^{k-1}A_n}{c^n}\int_{\mathbb{R}^n} g$. Hence if $\int g \ne 0$, then for each $x$ there is $t_0$ with $u(x, t) \ne 0$ for all $t > t_0$.
:::

## 직관

평면의 공식은 공간의 공식에서 내려왔습니다. 네 차원의 공식도 같은 방법으로 다섯 차원의 공식에서 내려옵니다. 네 차원의 자료를 다섯째 좌표에 따르지 않는 다섯 차원의 자료로 보고, 홀수 차원의 공식으로 답을 구한 다음, 그 답이 다섯째 좌표에 따르지 않는다는 것을 씁니다. 새로 할 계산은 거의 없습니다. 구면 위의 평균이 공 위의 가중 적분으로 바뀔 뿐입니다.

바뀌는 것은 성질입니다. 다섯 차원의 구면을 네 차원으로 내리누르면 공 전체가 덮입니다. 그래서 짝수 차원에서는 공의 안쪽, 곧 이미 신호가 지나갔을 자리의 자료가 값에 계속 들어옵니다. (4)는 그 꼬리가 어떤 모양인지 정확하게 적습니다. 처음 속도가 남기는 꼬리의 크기는 $t^{-(n-1)}$ 정도여서 차원이 클수록 빨리 사라지지만, $\int g \ne 0$이면 한 점에서 정확히 $0$이 되어 머무르지는 않습니다.

(4)의 부호도 눈여겨볼 만합니다. $f = 0$이고 $g \ge 0$이 영함수가 아닐 때, 평면에서는 꼬리도 양수였습니다. 네 차원에서는 같은 조건에서 꼬리가 음수입니다. 미분이 한 번 들어올 때마다 부호가 바뀌기 때문입니다.

## 증명

:::idea
자료를 한 차원 올려 홀수 차원의 공식을 쓰고 [[method-of-descent|내려오는 방법]]으로 내려온다. 꼬리의 식은 $N_g$를 공 $B(0, R)$ 위의 적분으로 고쳐 쓰고 $\mathsf{D}$를 $k - 1$번 적용해 얻는다.
:::

:::hint
(4)에서 $t^{2k-1}N_g(x, t)$를 $y = x + ctz$로 바꾸어 적으면 $t$는 무게 $(c^2t^2 - \lVert x - y \rVert^2)^{-1/2}$ 안에만 남는다.
:::

:::proof
**1의 증명.** 등식은 [[method-of-descent|내려오는 방법]]의 (4)에서 $r = ct$로 둔 것이다. $\varphi$가 $m$번 연속미분가능하면 $\varphi^{\uparrow}$도 그렇고([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (5)), $(x, t, \omega)$에서의 값이 $\varphi^{\uparrow}(x \frown 0 + ct\omega)$인 함수의 $x$의 좌표와 $t$에 대한 $m$계 이하의 편도함수는 모두 연속이다. 따라서 [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (5)의 (iii)에 의해 $N_\varphi$는 $m$번 연속미분가능하다.

**2의 증명.** $f^{\uparrow}$는 $k + 2$번, $g^{\uparrow}$는 $k + 1$번 연속미분가능하다. [[wave-equation-in-odd-dimensions|홀수 차원의 파동방정식]]의 (2)에 의해 초깃값이 $f^{\uparrow}$, $g^{\uparrow}$인 $\mathbb{R}^{n+1} \times \mathbb{R}$의 해 $U$가 있고, (1)에 의해 그 식에 나오는 구면 평균의 $(x \frown y, t)$에서의 값은 $N_f(x, t)$와 $N_g(x, t)$이다. 곧 $U(x \frown y, t)$는 (2)의 오른쪽이다. 내려오는 방법의 (1)에 의해 $u(x, t) = U(x \frown 0, t)$는 초깃값이 $f$, $g$인 해이다. 하나뿐인 것은 [[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)이다.

**3의 증명.** [[volume-of-the-n-ball|n차원 공의 부피]]의 (3)에 의해 $\kappa_3 = \frac{4\pi}{3}$, $\kappa_5 = \frac{8\pi^2}{15}$이므로 상수는 $\frac{2}{4\pi} = \frac{1}{2\pi}$와 $\frac{2 \cdot 15}{5 \cdot 8\pi^2} = \frac{3}{4\pi^2}$이다. $T_1\varphi = t\varphi$, $b_1 = 1$이고 $T_2\varphi = 3t\varphi + t^2\varphi'$, $b_2 = 3$이므로 나머지가 나온다.

**4의 증명.** (i) $x$를 고정하고 $\rho = \lVert x \rVert + R$, $C_n = \frac{2}{(n+1)\kappa_{n+1}}$라 하자. $g$는 연속이므로 $\lVert y \rVert \ge R$에서 $0$이다. $ct > \rho$이면 $B(0, R) \subseteq B(x, ct)$이다. $y = x + ctz$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5)) $\sqrt{1 - \lVert z \rVert^2} = \frac{1}{ct}\sqrt{c^2t^2 - \lVert x - y \rVert^2}$이므로
$$
\begin{aligned}
&t^{2k-1}N_g(x, t) \\
&\ = C_nc^{1-2k}\int_{B(0,R)} \tfrac{g(y)\,dy}{\sqrt{c^2t^2 - \lVert x - y \rVert^2}}
\end{aligned} \quad (\dagger)
$$
이다. 적분하는 곳을 $B(x, ct)$에서 $B(0, R)$로 줄일 수 있는 까닭은 나머지에서 피적분함수가 $0$이기 때문이다.

자연수 $i$에 대하여
$$
\begin{aligned}
&K_i(t) \\
&\ = \int_{B(0,R)} \tfrac{g(y)\,dy}{(c^2t^2 - \lVert x - y \rVert^2)^{i-1/2}}
\end{aligned}
$$
로 두자. $\rho < ct_1$인 $t_1$을 잡으면 $t \ge t_1$, $y \in B(0, R)$에서 $c^2t^2 - \lVert x - y \rVert^2 \ge c^2t_1^2 - \rho^2 > 0$이므로, 피적분함수와 그 $t$에 대한 도함수는 유계인 닫힌구간의 $t$에서 상수로 눌린다. [[parameter-integrals-over-open-sets|열린집합 위의 매개변수 적분]]의 (4)에 의해 적분 안에서 미분할 수 있고
$$
\begin{aligned}
&t^{-1}K_i'(t) \\
&\quad = -(2i - 1)c^2K_{i+1}(t)
\end{aligned}
$$
이다. $(\dagger)$의 오른쪽은 $C_nc^{1-2k}K_1(t)$이므로, 홀수 차원의 파동방정식의 (1)의 (i)에 의해 $ct > \rho$에서
$$
\begin{aligned}
&T_kN_g(x, t) \\
&\ = C_nc^{1-2k}(-c^2)^{k-1}a_k\,K_k(t) \\
&\ = (-1)^{k-1}C_nc^{-1}a_k\,K_k(t)
\end{aligned}
$$
이다. 여기서 $a_k$는 $1 \le i \le k - 1$인 $2i - 1$을 모두 곱한 수이고($k = 1$이면 $1$) $b_k = (2k - 1)a_k = (n - 1)a_k$이다. $u = b_k^{-1}T_kN_g$이고 $k - \frac12 = \frac{n-1}{2}$, $\frac{C_n}{n-1} = A_n$이므로 적은 식이 된다.

(ii) $ct > \rho$이고 $y \in B(0, R)$이면 $\lVert x - y \rVert \le \rho$이므로
$$
\begin{aligned}
1 &\le \frac{(ct)^{n-1}}{(c^2t^2 - \lVert x - y \rVert^2)^{(n-1)/2}} \\
&\le \Bigl(1 - \frac{\rho^2}{c^2t^2}\Bigr)^{-(n-1)/2}
\end{aligned}
$$
이고 오른쪽은 $t \to \infty$일 때 $1$로 수렴한다. 곧 가운데의 값은 $y$에 대하여 고르게 $1$로 수렴한다. $g$는 유계이므로 $(ct)^{n-1}K_k(t)$는 $\int_{B(0,R)} g = \int_{\mathbb{R}^n} g$로 수렴하고([[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (iii)), (i)에서 극한이 나온다. 극한이 $0$이 아니면 $t$가 충분히 클 때 $u(x, t) \ne 0$이다.
:::

## 예시와 반례

:::example[네 차원에서 처음 모양이 거리의 제곱일 때]
$n = 4$, $f(x) = \lVert x \rVert^2$, $g = 0$입니다. $f^{\uparrow}(x \frown y) = \lVert x \rVert^2$의 구면 평균은 $\omega \in \mathbb{S}^4$에서 $\mathsf{m}(\omega_i^2) = \frac15$인 것을 네 번 더해 $N_f = \lVert x \rVert^2 + \frac45c^2t^2$입니다. 따라서
$$
\begin{aligned}
&tN_f + \frac{t^2}{3}\,\partial_tN_f \\
&\ = t\lVert x \rVert^2 + \frac{4c^2t^3}{5} + \frac{8c^2t^3}{15} \\
&\ = t\lVert x \rVert^2 + \frac{4c^2t^3}{3}
\end{aligned}
$$
이고 $u(x, t) = \lVert x \rVert^2 + 4c^2t^2$입니다. $\partial_t\partial_tu = 8c^2$이고 $\operatorname{lap} u = 8$이므로 맞습니다.
:::

:::example[네 차원의 꼬리]
$n = 4$, $c = 1$이고 $\lVert x \rVert \le 1$에서 $g(x) = (1 - \lVert x \rVert^2)^4$, 그 밖에서 $g = 0$, $f = 0$이라 합시다. $A_4 = \frac{1}{4\pi^2}$이고 $\mathbb{R}^4$에서 반지름이 $r$인 구면의 넓이는 $2\pi^2r^3$이므로 $t > 1$에서
$$
\begin{aligned}
&u(0, t) \\
&\ = -\frac12\int_0^1 \frac{(1 - r^2)^4\,r^3}{(t^2 - r^2)^{3/2}}\,dr
\end{aligned}
$$
입니다. $t = 2$이면 약 $-0.00117$입니다. $t^3u(0, t)$는 $t = 2$, $5$, $20$에서 약 $-0.00935$, $-0.00848$, $-0.00834$이고, $t \to \infty$의 극한은 $-\frac12\int_0^1 (1 - r^2)^4r^3\,dr = -\frac{1}{120}$입니다.
:::

:::counterexample[처음 속도가 0 이상인데 음수가 되는 해]
앞의 예에서 $f = 0$이고 $g \ge 0$인데 $t > 1$이면 $u(0, t) < 0$입니다. 공간의 차원이 $1$, $2$, $3$일 때는 $f = 0$, $g \ge 0$이면 $t \ge 0$에서 $u \ge 0$이었습니다. 네 차원에서는 이 말이 거짓입니다.
:::

:::counterexample[적분이 0인 처음 속도]
(4)의 마지막 말에서 $\int g \ne 0$을 빼고 "$g$가 영함수가 아니면"으로 바꾸면 거짓입니다. $n = 2$이고 $g(x) = x_1(1 - \lVert x \rVert^2)_+^3$이라 합시다($s_+ = \max(s, 0)$). $g$는 $x_1$에 대하여 홀함수이므로 (4)의 (i)에서 모든 $t > R/c$에 대하여 $u(0, t) = 0$입니다.
:::

## 확인 질문

:::check[짝수 차원의 공식이 자료에 요구하는 매끄러움은 한 차원 위의 홀수 차원과 견주어 어떻습니까?]
같습니다. $n = 2k$와 $n = 2k + 1$에서 모두 $f$는 $k + 2$번, $g$는 $k + 1$번입니다. 짝수 차원의 공식이 홀수 차원의 공식에서 내려왔기 때문입니다.
:::

:::check[$g = 1$, $f = 0$이면 (2)의 값은 무엇입니까?]
$N_g$는 상수 $1$의 평균이므로 $1$이고, $T_k1 = b_kt$이므로 $u = t$입니다.
:::
