---
title: 상자의 정상파
title_en: Standing Waves in a Box
aliases: [직사각형 막의 진동, 상자 안의 파동, 네모난 북, 마디선, standing waves, normal modes of a box, rectangular membrane, nodal line]
kind: theorem
field: partial-differential-equations
msc: ["35L05", "35L20", "35C10"]
level: grad
summary: 벽에서 값이 0 인 상자 안의 파동은 사인의 곱에 시각의 삼각함수를 곱한 정상파들의 합이다. 계수가 충분히 빨리 작아지면 급수가 해이고, 차원이 3 이하이며 자료가 네 번 연속미분가능하고 모서리에서 맞으면 그렇게 된다. 한 차원의 줄과 달리 두 차원에서는 모든 진동이 되풀이되는 공통의 주기가 없고, 진동수 하나에 여러 모양이 있을 수 있다.
requires: [wave-equation-in-several-dimensions, energy-method-for-the-wave-equation, vibrating-string, dirichlet-eigenvalues-of-a-bounded-open-set, l2-space-of-an-open-set, orthonormal-family, cauchy-schwarz-inequality, absolutely-summable-scalar-function, sum-of-nonnegative-terms-over-a-set, p-series, termwise-partial-differentiation-of-series, operations-on-countable-sets, countably-infinite-set, iterated-integrals-on-a-box, integration-by-parts, uniform-convergence-and-integral, fundamental-theorem-of-calculus-second-form, irrationality-of-square-root-of-nonsquare, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, inverse-cosine]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in Rⁿ 장, Separation of Variables 절, Cartesian Coordinates 소절, wave_equ_Rn.tex:1228–1380"
    checked: original
    note: "출처는 직사각형 막의 디리클레 문제를 변수분리로 풀어 진동수와 이중 사인 급수를 얻고, 북의 다른 배음은 대부분 가장 낮은 진동수의 정수배가 아니라고 말한다. 출처의 예의 처음 모양은 (4x − x²)(2y − y²) 이고, 반례 '모서리에서 맞지 않는 처음 모양'의 처음 모양과 같은 꼴이다. n 차원의 급수가 해라는 것, (2), (3), (5), (6)의 증명은 이 사이트에서 썼다."
  - ref: dionne-partial-differential-equations
    loc: "Wave Equation in One-Dimension 장, Separation of variables 절의 정리와 비고, wave_equ.tex:784–947"
    checked: original
    note: "n = 1 인 경우이다. f 가 C³, g 가 C² 이고 양 끝에서 f = f″ = 0, g = 0 이면 사인 급수가 고전적 해라는 것을 계수의 제곱의 합으로 증명한다. (2)의 가정은 이보다 미분을 더 요구하고 n ≤ 3 을 다룬다. 비고는 줄의 배음의 진동수가 모두 가장 낮은 진동수의 정수배라고 말하며, (4)의 (i)이 이것이다."
  - ref: jakobsen-introduction-to-pdes
    loc: "10.2.1절 Vibrations of a string with fixed endpoints, 식 (297)–(309) (pp.133–136)"
    checked: original
    note: "양 끝을 붙잡은 줄의 정상파와 그 합, 마디가 있다. p.135 는 급수가 고전적 해가 되는 충분조건을 증명 없이 적는다. n = 1 인 경우이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $c$, $\ell_1, \dots, \ell_n$은 양의 실수이다.
$$
\begin{aligned}
\Omega = \{x \in \mathbb{R}^n :\ &\text{모든 } j\text{에서} \\
&0 < x_j < \ell_j\}, \\
\overline{\Omega} = \{x \in \mathbb{R}^n :\ &\text{모든 } j\text{에서} \\
&0 \le x_j \le \ell_j\}
\end{aligned}
$$
이고 $\partial\Omega = \overline{\Omega} - \Omega$이며 $V = \ell_1\ell_2 \cdots \ell_n$이다. 점 $(x, t)$, $\partial_t$, $\operatorname{lap}$, 해와 초깃값은 [[wave-equation-in-several-dimensions|여러 차원의 파동방정식]], 경계까지 이어지는 해의 집합 $\mathcal{W}_T(\Omega)$는 [[energy-method-for-the-wave-equation|파동방정식의 에너지 방법]]의 것이다. 외력은 모두 $0$이다. 함수 $\overline{\Omega} \to \mathbb{R}$가 $\overline{\Omega}$에서 **$k$번 연속미분가능**하다는 것은 연속이고 $\Omega$에서 $k$번 연속미분가능하며 $k$계 이하의 편도함수가 모두 $\overline{\Omega}$의 연속함수로 넓혀진다는 뜻이다. 넓힌 함수는 같은 기호로 쓴다.

자연수의 열 $m = (m_1, \dots, m_n)$마다
$$
\begin{aligned}
S_m(x) &= \prod_{j=1}^{n} \sin\frac{\pi m_jx_j}{\ell_j}, \\
\mu_m &= \pi^2\sum_{j=1}^{n} \frac{m_j^2}{\ell_j^2}, \quad \omega_m = c\sqrt{\mu_m}
\end{aligned}
$$
으로 두고, 연속함수 $\varphi : \overline{\Omega} \to \mathbb{R}$의 계수를
$$
b_m(\varphi) = \frac{2^n}{V}\int_{\overline{\Omega}} \varphi\,S_m
$$
으로 둔다. $\sum_m$은 자연수의 열 $m$ 전체 위의 [[absolutely-summable-scalar-function|절대합가능한 함수의 합]]이다. 실수 $\alpha$, $\beta$에 대한 함수
$$
(\alpha\cos\omega_mt + \beta\sin\omega_mt)\,S_m(x)
$$
를 상자의 **정상파**(standing wave)라 한다.

다음이 성립한다.

1. (**정상파의 합은 해이다**) 실수 $\alpha_m$, $\beta_m$이 $\sum_m (1 + \mu_m)|\alpha_m| < \infty$이고 $\sum_m (1 + \mu_m)^{1/2}|\beta_m| < \infty$이면
   $$
   \begin{aligned}
   &u(x, t) = \sum_m \Bigl(\alpha_m\cos\omega_mt \\
   &\quad + \frac{\beta_m}{\omega_m}\sin\omega_mt\Bigr)S_m(x)
   \end{aligned}
   $$
   는 $\mathbb{R}^n \times \mathbb{R}$에서 파동방정식의 해이고, 초깃값은 $\sum_m \alpha_mS_m$과 $\sum_m \beta_mS_m$이다. 어떤 $j$에서 $x_j \in \ell_j\mathbb{Z}$이면 $u(x, t) = 0$이다. $u$를 $\overline{\Omega} \times [0, \infty)$로 제한한 것은, 그 초깃값을 갖고 $\partial\Omega$에서 $0$인 $\mathcal{W}_\infty(\Omega)$의 하나뿐인 원소이다.
2. (**매끄러운 자료**) $n \le 3$이고 $f, g : \overline{\Omega} \to \mathbb{R}$가 네 번 연속미분가능하며 $\partial\Omega$에서 $f = \operatorname{lap} f = 0$, $g = \operatorname{lap} g = 0$이라 하자. 그러면 $\alpha_m = b_m(f)$, $\beta_m = b_m(g)$는 (1)의 조건을 만족하고, (1)의 $u$는 $\overline{\Omega}$에서 초깃값이 $f$, $g$이다.
3. (모서리에서 맞아야 하는 것) $0 < T \le \infty$이고 $u \in \mathcal{W}_T(\Omega)$가 외력이 $0$이고 $\partial\Omega$에서 $0$이며, $u$의 이계 이하의 편도함수가 모두 $\overline{\Omega} \times [0, T)$의 연속함수로 넓혀진다고 하자. 초깃값을 $f$, $g$라 하면 $\partial\Omega$에서 $f = 0$, $g = 0$, $\operatorname{lap} f = 0$이다.
4. (**주기와 겹침**)
   - (i) $n = 1$이면 (1)의 $u$는 모두 $u(x, t + 2\ell_1/c) = u(x, t)$이다.
   - (ii) $n = 2$이고 $\ell_1 = \ell_2$이면, $u(x, t) = \cos(\omega_{(1,1)}t)\,S_{(1,1)}(x) + \cos(\omega_{(1,2)}t)\,S_{(1,2)}(x)$에 대하여, 모든 $(x, t)$에서 $u(x, t + p) = u(x, t)$인 실수 $p$는 $0$뿐이다. $\omega_{(1,1)}$, $\omega_{(1,2)}$, $\omega_{(2,2)}$의 비는 $1 : \sqrt{5/2} : 2$이다.
   - (iii) $n = 2$이고 $\ell_1 = \ell_2 = \ell$이면 $\omega_m = \pi c\sqrt{65}/\ell$인 $m$은 $(1, 8)$, $(8, 1)$, $(4, 7)$, $(7, 4)$의 넷이고, $-\operatorname{lap}$의 디리클레 고윳값 $65\pi^2/\ell^2$의 고유공간은 $4$차원이다.
5. (**마디선**) $n = 2$, $\ell_1 = \ell_2 = \pi$이고 $|a| \le 1$인 실수 $a$에 대하여 $\Phi_a = S_{(1,2)} + a\,S_{(2,1)}$이라 하자. $\cos(c\sqrt{5}\,t)\,\Phi_a(x)$는 진동수가 $c\sqrt{5}$인 해이고, $\Omega$에서
   $$
   \Phi_a(x) = 0
   $$
   인 것은 정확히 $\cos x_2 + a\cos x_1 = 0$일 때이다. $0 < x_1 < \pi$마다 그런 $x_2 \in (0, \pi)$가 정확히 하나 있다. $a = 0$이면 $x_2 = \frac{\pi}{2}$, $a = 1$이면 $x_2 = \pi - x_1$, $a = -1$이면 $x_2 = x_1$이다.
6. (계수가 합쳐지면 그 함수이다) $\varphi : \overline{\Omega} \to \mathbb{R}$가 연속이고 $\sum_m |b_m(\varphi)| < \infty$이면 $\overline{\Omega}$의 모든 점에서 $\varphi(x) = \sum_m b_m(\varphi)\,S_m(x)$이다.
:::

:::english
Let $n$ be a natural number and $c, \ell_1, \dots, \ell_n > 0$; let $\Omega$ be the open box $0 < x_j < \ell_j$, $\overline{\Omega}$ the closed box, $\partial\Omega = \overline{\Omega} - \Omega$ and $V = \ell_1 \cdots \ell_n$. All forcing is $0$. A function $\overline{\Omega} \to \mathbb{R}$ is **$k$ times continuously differentiable** on $\overline{\Omega}$ if it is continuous, is so in $\Omega$, and its partial derivatives of order at most $k$ extend continuously to $\overline{\Omega}$.

For each sequence $m = (m_1, \dots, m_n)$ of natural numbers put $S_m(x) = \prod_{j=1}^{n} \sin(\pi m_jx_j/\ell_j)$, $\mu_m = \pi^2\sum_{j=1}^{n} m_j^2/\ell_j^2$, $\omega_m = c\sqrt{\mu_m}$, and $b_m(\varphi) = \frac{2^n}{V}\int_{\overline{\Omega}} \varphi\,S_m$ for continuous $\varphi$. The sum $\sum_m$ is over all such $m$. The functions $(\alpha\cos\omega_mt + \beta\sin\omega_mt)\,S_m(x)$ are the **standing waves** of the box.

1. (**Sums of standing waves are solutions**) If $\sum_m (1 + \mu_m)|\alpha_m| < \infty$ and $\sum_m (1 + \mu_m)^{1/2}|\beta_m| < \infty$, then $u(x, t) = \sum_m (\alpha_m\cos\omega_mt + \frac{\beta_m}{\omega_m}\sin\omega_mt)S_m(x)$ solves the wave equation on $\mathbb{R}^n \times \mathbb{R}$, with initial data $\sum_m \alpha_mS_m$ and $\sum_m \beta_mS_m$. If $x_j \in \ell_j\mathbb{Z}$ for some $j$, then $u(x, t) = 0$. The restriction of $u$ to $\overline{\Omega} \times [0, \infty)$ is the only element of $\mathcal{W}_\infty(\Omega)$ with these initial data that is $0$ on $\partial\Omega$.
2. (**Smooth data**) Let $n \le 3$, let $f, g : \overline{\Omega} \to \mathbb{R}$ be four times continuously differentiable, with $f = \operatorname{lap} f = 0$ and $g = \operatorname{lap} g = 0$ on $\partial\Omega$. Then $\alpha_m = b_m(f)$, $\beta_m = b_m(g)$ satisfy the conditions of (1), and the $u$ of (1) has initial data $f$, $g$ on $\overline{\Omega}$.
3. (What must match at the edges) Let $0 < T \le \infty$ and let $u \in \mathcal{W}_T(\Omega)$ have forcing $0$, vanish on $\partial\Omega$, and have all partial derivatives of order at most two extending continuously to $\overline{\Omega} \times [0, T)$. If its initial data are $f$, $g$, then $f = 0$, $g = 0$ and $\operatorname{lap} f = 0$ on $\partial\Omega$.
4. (**Periods and multiplicity**)
   - (i) If $n = 1$, every $u$ of (1) satisfies $u(x, t + 2\ell_1/c) = u(x, t)$.
   - (ii) If $n = 2$ and $\ell_1 = \ell_2$, then for $u(x, t) = \cos(\omega_{(1,1)}t)\,S_{(1,1)}(x) + \cos(\omega_{(1,2)}t)\,S_{(1,2)}(x)$ the only real $p$ with $u(x, t + p) = u(x, t)$ for all $(x, t)$ is $0$. The ratio of $\omega_{(1,1)}$, $\omega_{(1,2)}$, $\omega_{(2,2)}$ is $1 : \sqrt{5/2} : 2$.
   - (iii) If $n = 2$ and $\ell_1 = \ell_2 = \ell$, there are exactly four $m$ with $\omega_m = \pi c\sqrt{65}/\ell$, namely $(1, 8)$, $(8, 1)$, $(4, 7)$, $(7, 4)$, and the eigenspace of the Dirichlet eigenvalue $65\pi^2/\ell^2$ of $-\operatorname{lap}$ has dimension $4$.
5. (**Nodal lines**) Let $n = 2$, $\ell_1 = \ell_2 = \pi$, $|a| \le 1$ and $\Phi_a = S_{(1,2)} + a\,S_{(2,1)}$. Then $\cos(c\sqrt{5}\,t)\,\Phi_a(x)$ is a solution of frequency $c\sqrt{5}$, and in $\Omega$ one has $\Phi_a(x) = 0$ exactly when $\cos x_2 + a\cos x_1 = 0$. For each $0 < x_1 < \pi$ there is exactly one such $x_2 \in (0, \pi)$. It is $x_2 = \frac{\pi}{2}$ for $a = 0$, $x_2 = \pi - x_1$ for $a = 1$, and $x_2 = x_1$ for $a = -1$.
6. (Summable coefficients give back the function) If $\varphi : \overline{\Omega} \to \mathbb{R}$ is continuous and $\sum_m |b_m(\varphi)| < \infty$, then $\varphi(x) = \sum_m b_m(\varphi)\,S_m(x)$ at every point of $\overline{\Omega}$.
:::

## 직관

기타 줄을 튕기면 줄은 몇 가지 정해진 모양으로 떨립니다. 각 모양은 제자리에서 커졌다 작아졌다 할 뿐 옆으로 가지 않습니다. 네모난 북도 같습니다. 가로로 몇 번, 세로로 몇 번 굽는지를 정하면 모양 하나가 나오고, 많이 굽을수록 막이 세게 당겨져 빨리 떨립니다. 이 모양들을 섞으면 벽에서 멈춰 있는 파동이 모두 나옵니다.

줄과 북의 소리가 다른 까닭은 진동수의 비에 있습니다. 줄의 진동수는 가장 낮은 것의 $1, 2, 3, \dots$배라서, 가장 느린 모양이 한 바퀴 돌면 다른 것들도 모두 정수 바퀴를 돌아 처음으로 돌아옵니다. 네모난 북에서는 둘째 진동수가 첫째의 $\sqrt{5/2} \approx 1.58$배입니다. 무리수이므로, 함께 떨기 시작한 두 모양이 다시 동시에 처음으로 돌아오는 때가 없습니다.

두 차원에서 새로 생기는 일이 하나 더 있습니다. 정사각형 북을 대각선에 대해 뒤집으면 가로로 한 번, 세로로 두 번 굽은 모양이 가로로 두 번, 세로로 한 번 굽은 모양이 됩니다. 둘은 진동수가 같으므로 어떤 비율로 섞어도 여전히 한 진동수로 떨립니다. 그런데 움직이지 않는 선은 비율에 따라 달라집니다. 북 위에 모래를 뿌리면 같은 높이의 소리에서 서로 다른 무늬가 생길 수 있습니다.

## 증명

:::idea
항마다는 벽에서 $0$인 해이므로, 두 번 미분한 급수가 수렴하면 합도 해이다. 계수가 작아지는 빠르기는 부분적분이 준다. 자료가 벽에서 맞으면 $\operatorname{lap}$을 두 번 옮길 수 있어 $b_m(f)$가 $\mu_m^{-2}$배로 작아진다. 남는 것은 $\sum_m \mu_m^{-2} < \infty$인가이고, 이것이 $n \le 3$인 곳에서만 참이다.
:::

:::hint[1]
$\mu_m^2b_m(f)$는 어떤 함수의 계수인가? 그 계수들의 제곱의 합은 유한한가?
:::

:::hint[2]
$m_1^2 + \cdots + m_n^2 \ge (m_1m_2 \cdots m_n)^{2/n}$을 쓰면 여러 번호의 합이 번호 하나의 합의 곱으로 나뉜다.
:::

:::proof
자연수의 열 $m$ 전체의 집합을 $M$이라 하자. [[operations-on-countable-sets|가산집합의 부분집합·상·곱집합]]의 (4)에 의해 $M$은 가산이고 무한집합이므로 전단사 $\mathbb{N} \to M$이 있다([[countably-infinite-set|가산 무한 집합]]). 이 전단사로 번호를 매기면 $\sum_m$은 절대수렴하는 급수의 합이다.

**도함수의 크기.** $S_m$은 매끄럽고 $|S_m| \le 1$이다. $\pi m_j/\ell_j \le \sqrt{\mu_m}$이므로 일계 편도함수의 절댓값은 $\sqrt{\mu_m}$ 이하이고, 이계 편도함수의 절댓값은 $\mu_m$ 이하이다. 또 $\operatorname{lap} S_m = -\mu_mS_m$이다.

**1의 증명.** $m$번째 항을 $u_m$이라 하자. $\omega_m = c\sqrt{\mu_m}$이므로 $u_m$의 값, 일계, 이계 편도함수의 절댓값은 $c$만으로 정해지는 상수 $C$에 대하여 모두
$$
C(1 + \mu_m)|\alpha_m| + C(1 + \mu_m)^{1/2}|\beta_m|
$$
이하이다. 실제로 $|\alpha_m|$의 항에는 $\sqrt{\mu_m}$이 많아야 두 번 곱해지고, $|\beta_m|/\omega_m$의 항에서는 그 가운데 하나가 지워진다. 여기서 $\mu_m$은 양의 하계 $\mu_{(1, \dots, 1)}$을 가지므로 값 자체의 $|\beta_m|/\omega_m$도 $C|\beta_m|$ 이하이다. 이때는 $C$가 $\ell_j$에도 따르게 한다. 가정에 의해 이 어림의 합은 유한하므로 [[termwise-partial-differentiation-of-series|급수의 항별 편미분]]의 (5)에 의해 $u$는 두 번 연속미분가능하고 항마다 미분할 수 있다. 항마다 $\partial_t\partial_tu_m = -\omega_m^2u_m = c^2\operatorname{lap} u_m$이므로 $u$는 해이다. $t = 0$을 넣으면 초깃값을 얻는다. $x_j \in \ell_j\mathbb{Z}$이면 모든 $S_m(x) = 0$이다. $u$는 $\mathbb{R}^n \times \mathbb{R}$에서 두 번 연속미분가능하므로 제한은 $\mathcal{W}_\infty(\Omega)$의 원소이고, 하나뿐이라는 것은 파동방정식의 에너지 방법의 (3)이다.

**6의 증명.** $\psi = \sum_m b_m(\varphi)S_m$은 급수의 항별 편미분의 (2)에 의해 $\overline{\Omega}$에서 연속이다. 이 급수는 고르게 수렴하므로 $S_k$를 곱해 항마다 적분할 수 있다([[uniform-convergence-and-integral|고른 수렴과 적분]]을 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]으로 좌표마다 쓴다). [[dirichlet-eigenvalues-of-a-bounded-open-set|유계 열린집합의 디리클레 고윳값]]의 (5)의 (i)에 의해 $S_m$들은 둘씩 직교하고 $\int_{\Omega} S_k^2 = 2^{-n}V$이므로 $b_k(\psi) = b_k(\varphi)$이다. 따라서 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]]의 원소 $J_\Omega(\varphi - \psi)$는 모든 $J_\Omega S_k$와 직교한다. 같은 항목에 의해 이것들의 생성은 조밀하므로 $J_\Omega(\varphi - \psi) = 0$이고, 열린집합의 $\mathbf{L}^2$ 공간의 (2)의 (iii)에 의해 $\Omega$에서 $\varphi = \psi$이다. 두 함수는 $\overline{\Omega}$에서 연속이므로 $\overline{\Omega}$에서도 같다.

**2의 증명.** 먼저 $\varphi$가 $\overline{\Omega}$에서 두 번 연속미분가능하고 $\partial\Omega$에서 $0$이면
$$
b_m(\operatorname{lap}\varphi) = -\mu_m\,b_m(\varphi) \qquad (\ast)
$$
임을 보인다. $x_j$가 아닌 좌표를 $(0, \ell_i)$의 점으로 고정하면, $x_j$의 함수 $\varphi$는 $[0, \ell_j]$에서 두 번 연속미분가능하고 양 끝에서 $0$이다. $\sin(\pi m_jx_j/\ell_j)$도 양 끝에서 $0$이므로 [[integration-by-parts|부분적분]]을 두 번 하면
$$
\begin{aligned}
&\int_0^{\ell_j} \partial_j\partial_j\varphi\,\sin\frac{\pi m_jx_j}{\ell_j}\,dx_j \\
&\ = -\frac{\pi^2m_j^2}{\ell_j^2}\int_0^{\ell_j} \varphi\,\sin\frac{\pi m_jx_j}{\ell_j}\,dx_j
\end{aligned}
$$
이다. 양쪽이 고정한 좌표에 대해 연속이므로 끝의 값까지 성립한다. 상자 위의 반복 적분의 (3)과 (4)로 나머지 좌표에 대해 적분하고 $j$에 대해 더하면 $(\ast)$이다.

$f$와 $\operatorname{lap} f$는 모두 $(\ast)$의 조건을 만족하므로 $F = \operatorname{lap}\operatorname{lap} f$에 대하여 $b_m(f) = \mu_m^{-2}b_m(F)$이다. $F$는 연속이고 $(2^n/V)^{1/2}J_\Omega S_m$들은 정규직교 집합이므로 [[orthonormal-family|정규직교 집합과 순서 없는 합]]의 (3)의 (ii)에 의해
$$
\sum_m b_m(F)^2 \le \frac{2^n}{V}\int_{\overline{\Omega}} F^2 < \infty
$$
이다.

다음으로 $n \le 3$이면 $\sum_m \mu_m^{-2} < \infty$이다. $\ell$을 $\ell_j$ 가운데 가장 큰 것이라 하면
$$
\begin{aligned}
\mu_m &\ge \frac{\pi^2}{\ell^2}\max_j m_j^2 \\
&\ge \frac{\pi^2}{\ell^2}(m_1m_2 \cdots m_n)^{2/n}
\end{aligned}
$$
이므로 $\mu_m^{-2} \le (\ell/\pi)^4\prod_j m_j^{-4/n}$이다. $4/n > 1$이므로 [[p-series|p-급수]]의 (1)에 의해 $\sum_k k^{-4/n} < \infty$이고, 모든 $m_j \le N$인 $m$에 대한 $\prod_j m_j^{-4/n}$의 합은 $\bigl(\sum_{k \le N} k^{-4/n}\bigr)^n$이므로 $\bigl(\sum_k k^{-4/n}\bigr)^n$ 이하이다. $M$의 유한 부분집합은 모두 이런 $m$들의 집합에 포함되므로 [[sum-of-nonnegative-terms-over-a-set|집합 위의 합]]도 그 이하이다.

$\mu_m$은 양의 하계를 가지므로 상수 $C$가 있어 $(1 + \mu_m)\mu_m^{-2} \le C\mu_m^{-1}$이다. 유한 집합 $A \subseteq M$마다 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (4)에 의해
$$
\begin{aligned}
&\sum_{m \in A} (1 + \mu_m)|b_m(f)| \\
&\ \le C\sum_{m \in A} \mu_m^{-1}|b_m(F)| \\
&\ \le C\Bigl(\sum_m \mu_m^{-2}\Bigr)^{1/2}\Bigl(\sum_m b_m(F)^2\Bigr)^{1/2}
\end{aligned}
$$
이므로 $\sum_m (1 + \mu_m)|b_m(f)| < \infty$이다. $g$도 같은 조건을 만족하므로 $\sum_m (1 + \mu_m)|b_m(g)| < \infty$이고, 이것은 (1)이 요구하는 것보다 강하다. (1)의 초깃값 $\sum_m b_m(f)S_m$, $\sum_m b_m(g)S_m$은 (6)에 의해 $f$, $g$이다.

**3의 증명.** $p \in \partial\Omega$라 하자. $t > 0$에서 $u(p, t) = 0$이고 $u$는 연속이므로 $f(p) = u(p, 0) = 0$이다. $x \in \Omega$이고 $0 \le s < t < T$이면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]에 의해 $u(x, t) - u(x, s) = \int_s^t \partial_tu(x, \tau)\,d\tau$이다. $\partial_tu$는 $\overline{\Omega} \times [s, t]$에서 연속이고 이 집합은 콤팩트이므로 $x$를 $p$로 보낼 수 있고, $0 = \int_s^t \partial_tu(p, \tau)\,d\tau$이다. $s$, $t$는 임의이므로 모든 $\tau \in [0, T)$에서 $\partial_tu(p, \tau) = 0$이다. 특히 $g(p) = 0$이다. $\partial_tu$에 같은 논법을 쓰면 $\partial_t\partial_tu(p, \tau) = 0$이다. 방정식은 넓힌 함수들 사이에서도 성립하므로 $c^2\operatorname{lap} u(p, 0) = \partial_t\partial_tu(p, 0) = 0$이다. 끝으로 $\Omega$에서 $x$의 좌표에 대한 편도함수는 $t \to 0$일 때 콤팩트 집합에서 고르게 수렴하므로, 기본정리를 $x_j$ 방향으로 쓰면 $\operatorname{lap} f = \operatorname{lap} u(\cdot, 0)$이다. 두 함수의 연속 확장도 같으므로 $\operatorname{lap} f(p) = 0$이다.

**4의 증명.** (i) $n = 1$이면 $\omega_m = \pi cm_1/\ell_1$이고 $\omega_m \cdot 2\ell_1/c = 2\pi m_1$이므로 모든 항이 주기 $2\ell_1/c$를 갖는다. [[vibrating-string|양 끝을 붙잡은 줄]]의 (4)의 첫 식과 같은 주기이다.

(ii) $u(x, t + p) = u(x, t)$의 양쪽에 $S_{(1,1)}$이나 $S_{(1,2)}$를 곱해 $\Omega$에서 적분하면 모든 $t$에서 $\cos(\omega_{(1,1)}(t + p)) = \cos(\omega_{(1,1)}t)$이고 $\cos(\omega_{(1,2)}(t + p)) = \cos(\omega_{(1,2)}t)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\omega_{(1,1)}p = 2\pi k$, $\omega_{(1,2)}p = 2\pi k'$인 정수 $k$, $k'$이 있다. $p \ne 0$이면 $k \ne 0$이고 $k'/k = \omega_{(1,2)}/\omega_{(1,1)} = \sqrt{5/2} = \sqrt{10}/2$이므로 $\sqrt{10}$이 유리수이다. $10$은 제곱수가 아니므로 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)에 어긋난다. 비는 $\mu_{(1,1)} : \mu_{(1,2)} : \mu_{(2,2)} = 2 : 5 : 8$에서 나온다.

(iii) $m_1^2 + m_2^2 = 65$인 자연수의 쌍을 찾는다. $m_1 = 1, \dots, 8$에서 $65 - m_1^2$은 차례로 $64, 61, 56, 49, 40, 29, 16, 1$이고, 제곱수는 $64$, $49$, $16$, $1$이다. 유계 열린집합의 디리클레 고윳값의 (4)와 (5)에 의해 고유공간의 차원은 이 $m$의 개수이다.

**5의 증명.** $\mu_{(1,2)} = \mu_{(2,1)} = 5$이므로 (1)에 의해 적은 함수는 해이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]에서 $\sin 2s = 2\sin s\cos s$이므로
$$
\begin{aligned}
\Phi_a(x) &= 2\sin x_1\sin x_2 \\
&\quad \cdot (\cos x_2 + a\cos x_1)
\end{aligned}
$$
이고 $\Omega$에서 $\sin x_1\sin x_2 > 0$이다. $0 < x_1 < \pi$이면 $|a\cos x_1| < 1$이고, 코사인은 $(0, \pi)$에서 $(-1, 1)$로의 전단사이므로([[inverse-cosine|아크코사인]]) $\cos x_2 = -a\cos x_1$인 $x_2$가 정확히 하나이다. $\cos(\pi - x_1) = -\cos x_1$에서 나머지가 나온다.
:::

## 예시와 반례

:::example[계수를 끝까지 구할 수 있는 처음 모양]
$n = 2$, $\ell_1 = \ell_2 = 1$이고 $p(s) = s^4 - 2s^3 + s$라 합시다. $p(0) = p(1) = 0$이고 $p''(s) = 12s(s - 1)$도 양 끝에서 $0$입니다. $f(x) = p(x_1)p(x_2)$, $g = 0$으로 두면 벽에서 $f = 0$이고 $\operatorname{lap} f = p''(x_1)p(x_2) + p(x_1)p''(x_2) = 0$이므로 (2)를 쓸 수 있습니다.

부분적분을 네 번 하면 $p'''' = 24$이므로 자연수 $k$에서
$$
\begin{aligned}
&2\int_0^1 p(s)\sin(k\pi s)\,ds \\
&\ = \frac{2}{(k\pi)^4}\int_0^1 24\sin(k\pi s)\,ds
\end{aligned}
$$
이고, 이 값은 $k$가 홀수이면 $\frac{96}{(k\pi)^5}$, 짝수이면 $0$입니다. 따라서
$$
\begin{aligned}
&u(x, t) = \frac{96^2}{\pi^{10}}\sum_{m_1, m_2 \text{ 홀수}} \frac{1}{m_1^5m_2^5} \\
&\quad \cdot \cos\bigl(\pi c\sqrt{m_1^2 + m_2^2}\,t\bigr) \\
&\quad \cdot \sin(\pi m_1x_1)\sin(\pi m_2x_2)
\end{aligned}
$$
입니다. 둘째로 큰 계수는 $(1, 3)$, $(3, 1)$의 것이고 첫째의 $3^{-5} = \frac{1}{243}$입니다. 북은 거의 가장 낮은 소리만 냅니다.
:::

:::example[마디선이 돌아가는 북]
(5)에서 $a$를 $0$에서 $1$까지 키우면 마디선은 가로로 누운 선 $x_2 = \frac{\pi}{2}$에서 대각선 $x_1 + x_2 = \pi$까지 바뀝니다. 중간의 $a$에서는 굽은 선입니다. 이를테면 $a = \frac12$이면 왼쪽 벽에 가까이 갈 때 $x_2$는 $\cos x_2 = -\frac12$인 $\frac{2\pi}{3}$로, 오른쪽 벽에서는 $\frac{\pi}{3}$로 다가갑니다. 어느 $a$에서나 마디선은 한가운데 $(\frac{\pi}{2}, \frac{\pi}{2})$를 지납니다.
:::

:::counterexample[모서리에서 맞지 않는 처음 모양]
$n = 2$, $\ell_1 = \ell_2 = 1$이고 $f(x) = x_1(1 - x_1)x_2(1 - x_2)$, $g = 0$이라 합시다. 벽에서 $f = 0$이지만
$$
\begin{aligned}
&\operatorname{lap} f(x) \\
&\ = -2x_2(1 - x_2) - 2x_1(1 - x_1)
\end{aligned}
$$
이므로 벽의 점 $(0, \frac12)$에서 $\operatorname{lap} f = -\frac12 \ne 0$입니다. (3)에 의해 이계 편도함수까지 $t = 0$의 벽으로 이어지는 해는 없습니다. 벽의 점은 움직이지 않는데 방정식은 처음 순간에 가속도 $-\frac{c^2}{2}$을 요구하기 때문입니다.
:::

:::counterexample[두 차원에도 주기가 있는 해가 있다]
두 차원에서도 특별한 해에는 주기가 있습니다. 정상파 하나는 언제나 주기 $2\pi/\omega_m$을 갖습니다. 또 정사각형에서 $\omega_{(2,2)} = 2\omega_{(1,1)}$이므로 $S_{(1,1)}$과 $S_{(2,2)}$만 섞은 해도 주기적입니다. (4)의 (ii)가 말하는 것은 모든 해에 통하는 주기가 없다는 것입니다.
:::

## 확인 질문

:::check[증명에서 $n \le 3$은 어디에 쓰였습니까?]
$\sum_m \mu_m^{-2} < \infty$에 쓰였습니다. $p$-급수의 지수가 $4/n$이므로 $4/n > 1$이어야 합니다. 차원이 더 높으면 자료를 더 많이 미분할 수 있고 벽에서 $\operatorname{lap}\operatorname{lap} f = 0$ 같은 조건도 맞는다고 가정해 $\mu_m$의 지수를 키우면 됩니다.
:::

:::check[정사각형 북에서 $\omega_{(1,1)}$ 다음으로 낮은 진동수의 고유공간은 몇 차원입니까?]
$m_1^2 + m_2^2 = 5$인 쌍은 $(1, 2)$, $(2, 1)$이므로 $2$차원입니다. (5)의 $\Phi_a$는 이 공간의 원소입니다. 가로와 세로의 길이가 조금만 달라도 두 진동수는 갈라집니다.
:::
