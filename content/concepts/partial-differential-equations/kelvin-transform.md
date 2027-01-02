---
title: 켈빈 변환
title_en: The Kelvin Transform
aliases: [구면에 대한 뒤집기, 구면 반전, 무한대에서 정칙인 조화함수, inversion in a sphere, harmonic at infinity, regular at infinity]
kind: definition
field: partial-differential-equations
msc: ["31B05", "35J05", "35A30"]
level: grad
summary: "구면에 대한 뒤집기로 점을 옮기고 거리의 거듭제곱을 곱해 함수를 옮기면 조화함수가 조화함수로 간다. 이 변환으로 공의 바깥에서 조화인 함수의 무한대에서의 행동을 원점에서의 행동으로 바꾸어 읽고, 무한대에서 정칙이라는 말을 정하며, 공의 그린 함수에서 반공간의 그린 함수를 얻는다."
requires: [standard-inner-product, norm-in-inner-product-space, open-ball, harmonic-function-in-rn, vector-fields-and-forms, green-function-of-a-ball, open-set-in-metric-space, k-times-continuously-differentiable, standard-basis, green-function-of-the-half-space, rules-for-k-times-continuously-differentiable-maps, weyl-lemma, mean-value-inequality, removable-singularity-in-rn, fundamental-solution-of-the-laplacian]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절, 뒤집기와 Kelvin Transform 의 정의, potential.tex:188–299; 무한대에서 조화인 함수의 조건, potential.tex:407–481(label pot_infty_u); 법선도함수의 크기, potential.tex:487–600(label pot_infty_ddu)"
    checked: original
    note: "출처는 반지름이 1 인 구면만 쓴다. (2)의 식에서 R = 1 인 것을 출처는 일반 좌표변환에서의 라플라시안의 식으로 얻고, 이 항목은 바로 미분한다. 출처는 켈빈 변환이 원점에서 제거가능 특이점을 가질 때 무한대에서 조화(harmonic at infinity)라고 하며, 이 항목은 같은 것을 무한대에서 정칙이라 한다. 동치 조건도 (3)의 것과 같다. 출처는 바깥쪽 법선도함수의 크기를 구면조화함수의 급수로 어림하고, (4)는 늘린 함수가 원점 둘레에서 연속미분가능하다는 것으로 그래디언트 전체를 어림한다."
  - ref: dionne-partial-differential-equations
    loc: "공의 그린 함수를 만드는 곳의 구면에 대한 반사점, laplace.tex:2454–2546"
    checked: original
    note: "출처는 단위 공의 그린 함수의 둘째 항을 반사점으로 적는다. (6)은 그 식과 반공간의 식이 뒤집기로 서로 옮겨진다는 것이다."
  - ref: lebl-guide-complex-analysis
    loc: "7.1.1소절 Real and imaginary parts of holomorphic functions, Exercise 7.1.5 (p.168)"
    checked: original
    note: "단위원판의 조화함수 f 에 대하여 f(z/|z|²) 가 원판 밖에서 조화임을 보이라는 문제이다. n = 2, R = 1 일 때의 켈빈 변환이고, 이때에는 거리의 거듭제곱이 곱해지지 않는다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $R > 0$이다. $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\lVert \cdot \rVert$은 그 [[norm-in-inner-product-space|노름]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]], 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

**뒤집기.** $x \in \mathbb{R}^n - \{0\}$에 대하여
$$
x^* = \frac{R^2}{\lVert x \rVert^2}\,x
$$
로 두고, $x$를 $x^*$로 보내는 사상을 구면 $\partial B(0, R)$에 대한 **뒤집기**(inversion)라 한다. $x^*$는 [[green-function-of-a-ball|공의 그린 함수]]의 반사점이다. $U \subseteq \mathbb{R}^n - \{0\}$이면 $U^* = \{x^* : x \in U\}$로 쓴다.

**켈빈 변환.** $U \subseteq \mathbb{R}^n - \{0\}$이 [[open-set-in-metric-space|열린집합]]이고 $u : U \to \mathbb{R}$라 하자. $x \in U^*$에서
$$
\operatorname{Kel}_Ru(x) = \Bigl(\frac{R}{\lVert x \rVert}\Bigr)^{n-2}u(x^*)
$$
로 정한 함수 $\operatorname{Kel}_Ru : U^* \to \mathbb{R}$를 $u$의 **켈빈 변환**(Kelvin transform)이라 한다.

다음이 성립한다.

1. (뒤집기의 성질) $x, y \in \mathbb{R}^n - \{0\}$이라 하자.
   - (i) $\lVert x \rVert\lVert x^* \rVert = R^2$이고 $(x^*)^* = x$이다. $x^* = x$인 것은 정확히 $\lVert x \rVert = R$일 때이다.
   - (ii) $\lVert x^* - y^* \rVert = \dfrac{R^2\lVert x - y \rVert}{\lVert x \rVert\lVert y \rVert}$이다.
   - (iii) $U^*$는 열린집합이고 $\operatorname{Kel}_R(\operatorname{Kel}_Ru) = u$이다. $u$가 [[k-times-continuously-differentiable|k번 연속미분가능]]하거나 매끄러우면 $\operatorname{Kel}_Ru$도 그러하다.
2. (**라플라시안**) $u$가 두 번 연속미분가능하면 모든 $x \in U^*$에서
   $$
   \begin{aligned}
   &\operatorname{lap}(\operatorname{Kel}_Ru)(x) \\
   &\quad = \Bigl(\frac{R}{\lVert x \rVert}\Bigr)^{n+2}(\operatorname{lap}u)(x^*)
   \end{aligned}
   $$
   이다. 따라서 $u$가 $U$에서 조화인 것은 정확히 $\operatorname{Kel}_Ru$가 $U^*$에서 조화일 때이다.
3. (**무한대에서 정칙**) $n \ge 2$, $a \ge 0$이고 $u$가 $\{x : \lVert x \rVert > a\}$에서 조화라 하자. 다음은 서로 같다.
   - (가) $0$의 둘레에서 조화이고 $0$ 밖에서 $\operatorname{Kel}_Ru$와 같은 함수가 있다. 곧 $\operatorname{Kel}_Ru$의 특이점 $0$을 제거할 수 있다.
   - (나) $\lVert x \rVert \to \infty$일 때, $n \ge 3$이면 $u(x) \to 0$이고 $n = 2$이면 $u(x)/\ln\lVert x \rVert \to 0$이다.
   - (다) $C$와 $b > a$가 있어 $\lVert x \rVert \ge b$에서 $|u(x)| \le C\lVert x \rVert^{2-n}$이다. $n = 2$이면 무한대의 둘레에서 유계라는 뜻이다.

   이때 $u$가 **무한대에서 정칙**(regular at infinity)이라 한다. (나)에는 $R$이 나오지 않으므로 이 말은 $R$을 고르는 방법에 따르지 않는다.
4. (무한대에서의 크기) (3)의 $u$가 무한대에서 정칙이면, $n \ge 2$에서 $\lVert x \rVert \to \infty$일 때 $\lVert x \rVert^{n-2}u(x)$는 어떤 실수 $\alpha$로 수렴한다. $w(x) = u(x) - \alpha\lVert x \rVert^{2-n}$으로 두면 모든 $b > a$에 대하여 $C$가 있어 $\lVert x \rVert \ge b$에서
   $$
   \begin{aligned}
   |w(x)| &\le C\lVert x \rVert^{1-n}, \\
   \lVert \operatorname{grad}w(x) \rVert &\le C\lVert x \rVert^{-n}
   \end{aligned}
   $$
   이다. 따라서 $n \ge 3$이면 $\lVert x \rVert \ge b$에서
   $$
   \begin{aligned}
   |u(x)| &\le C'\lVert x \rVert^{2-n}, \\
   \lVert \operatorname{grad}u(x) \rVert &\le C'\lVert x \rVert^{1-n}
   \end{aligned}
   $$
   인 $C'$이 있고, $n = 2$이면 $|u(x) - \alpha| \le C\lVert x \rVert^{-1}$이고 $\lVert \operatorname{grad}u(x) \rVert \le C\lVert x \rVert^{-2}$이다.
5. (동차다항식) $k \ge 0$이 정수이고 $P : \mathbb{R}^n \to \mathbb{R}$가 $k$차 동차다항식, 곧 차수가 $k$인 단항식의 일차결합이며 조화라 하자. $x \ne 0$에서
   $$
   \begin{aligned}
   &\operatorname{Kel}_RP(x) \\
   &\quad = R^{n-2+2k}\lVert x \rVert^{2-n-2k}P(x)
   \end{aligned}
   $$
   이고, $\lVert x \rVert^{2-n-2k}P(x)$는 $\mathbb{R}^n - \{0\}$에서 조화이다.
6. (**공과 반공간**) $n \ge 2$, $H = \{x \in \mathbb{R}^n : x_n > 0\}$이고 $c = -e_n$은 [[standard-basis|표준기저]]의 마지막 원소의 $-1$배라 하자. $x \ne c$에서
   $$
   J(x) = c + \frac{2(x - c)}{\lVert x - c \rVert^2}
   $$
   로 둔다. $J$는 중심이 $c$이고 반지름이 $\sqrt{2}$인 구면에 대한 뒤집기이다.
   - (i) $J(J(x)) = x$이고 $1 - \lVert J(x) \rVert^2 = \dfrac{4x_n}{\lVert x - c \rVert^2}$이다. 따라서 $J$는 $H$를 $B(0, 1)$로, $\overline{H}$를 $C(0, 1) - \{c\}$로 일대일로 옮긴다.
   - (ii) $y \in H$, $x \in \overline{H}$, $x \ne y$이면 [[green-function-of-the-half-space|반공간의 그린 함수]] $\mathfrak{G}_H$와 공의 그린 함수 사이에
     $$
     \begin{aligned}
     &\mathfrak{G}_H(x, y) \\
     &\ = \Bigl(\frac{2}{\lVert x - c \rVert\lVert y - c \rVert}\Bigr)^{n-2} \\
     &\qquad \cdot \mathfrak{G}_{B(0, 1)}(J(x), J(y))
     \end{aligned}
     $$
     가 성립한다.
   - (iii) $u : B(0, 1) \to \mathbb{R}$가 두 번 연속미분가능하다고 하자. $u$가 $B(0, 1)$에서 조화인 것은 정확히 $x$에서의 값이 $\lVert x - c \rVert^{2-n}u(J(x))$인 함수가 $H$에서 조화일 때이다.

$n = 2$이면 $\operatorname{Kel}_Ru(x) = u(x^*)$이다.
:::

:::english
Let $n$ be a natural number and $R > 0$. The inner product, its norm, the balls $B(p, r)$ and $C(p, r)$, harmonic functions, $\operatorname{grad}$ and $\operatorname{lap}$ are those of the corresponding entries.

**Inversion.** For $x \in \mathbb{R}^n - \{0\}$ put $x^* = \frac{R^2}{\lVert x \rVert^2}x$. The map sending $x$ to $x^*$ is called the **inversion** in the sphere $\partial B(0, R)$. The point $x^*$ is the reflected point of the entry on the Green function of a ball. For $U \subseteq \mathbb{R}^n - \{0\}$ write $U^* = \{x^* : x \in U\}$.

**Kelvin transform.** Let $U \subseteq \mathbb{R}^n - \{0\}$ be open and $u : U \to \mathbb{R}$. The function $\operatorname{Kel}_Ru : U^* \to \mathbb{R}$ defined by $\operatorname{Kel}_Ru(x) = (R/\lVert x \rVert)^{n-2}u(x^*)$ for $x \in U^*$ is called the **Kelvin transform** of $u$.

The following hold.

1. (Properties of the inversion) Let $x, y \in \mathbb{R}^n - \{0\}$.
   - (i) $\lVert x \rVert\lVert x^* \rVert = R^2$ and $(x^*)^* = x$. We have $x^* = x$ if and only if $\lVert x \rVert = R$.
   - (ii) $\lVert x^* - y^* \rVert = \frac{R^2\lVert x - y \rVert}{\lVert x \rVert\lVert y \rVert}$.
   - (iii) $U^*$ is open and $\operatorname{Kel}_R(\operatorname{Kel}_Ru) = u$. If $u$ is $k$ times continuously differentiable or smooth, so is $\operatorname{Kel}_Ru$.
2. (**Laplacian**) If $u$ is twice continuously differentiable, then $\operatorname{lap}(\operatorname{Kel}_Ru)(x) = (R/\lVert x \rVert)^{n+2}(\operatorname{lap}u)(x^*)$ for all $x \in U^*$. Hence $u$ is harmonic on $U$ if and only if $\operatorname{Kel}_Ru$ is harmonic on $U^*$.
3. (**Regular at infinity**) Let $n \ge 2$, $a \ge 0$ and let $u$ be harmonic on $\{x : \lVert x \rVert > a\}$. The following are equivalent.
   - (a) There is a function that is harmonic near $0$ and equal to $\operatorname{Kel}_Ru$ away from $0$; that is, the singularity $0$ of $\operatorname{Kel}_Ru$ is removable.
   - (b) As $\lVert x \rVert \to \infty$, $u(x) \to 0$ if $n \ge 3$, and $u(x)/\ln\lVert x \rVert \to 0$ if $n = 2$.
   - (c) There are $C$ and $b > a$ with $|u(x)| \le C\lVert x \rVert^{2-n}$ for $\lVert x \rVert \ge b$. For $n = 2$ this means bounded near infinity.

   In this case $u$ is called **regular at infinity**. Since $R$ does not occur in (b), the notion does not depend on the choice of $R$.
4. (Size at infinity) Let $n \ge 2$ and let the $u$ of (3) be regular at infinity. Then $\lVert x \rVert^{n-2}u(x)$ converges to some real number $\alpha$ as $\lVert x \rVert \to \infty$. Put $w(x) = u(x) - \alpha\lVert x \rVert^{2-n}$. For every $b > a$ there is $C$ with $|w(x)| \le C\lVert x \rVert^{1-n}$ and $\lVert \operatorname{grad}w(x) \rVert \le C\lVert x \rVert^{-n}$ for $\lVert x \rVert \ge b$. Hence, for $n \ge 3$, there is $C'$ with $|u(x)| \le C'\lVert x \rVert^{2-n}$ and $\lVert \operatorname{grad}u(x) \rVert \le C'\lVert x \rVert^{1-n}$ for $\lVert x \rVert \ge b$; for $n = 2$, $|u(x) - \alpha| \le C\lVert x \rVert^{-1}$ and $\lVert \operatorname{grad}u(x) \rVert \le C\lVert x \rVert^{-2}$.
5. (Homogeneous polynomials) Let $k \ge 0$ be an integer and let $P : \mathbb{R}^n \to \mathbb{R}$ be a homogeneous polynomial of degree $k$, that is, a linear combination of monomials of degree $k$, that is harmonic. For $x \ne 0$, $\operatorname{Kel}_RP(x) = R^{n-2+2k}\lVert x \rVert^{2-n-2k}P(x)$, and $\lVert x \rVert^{2-n-2k}P(x)$ is harmonic on $\mathbb{R}^n - \{0\}$.
6. (**Ball and half-space**) Let $n \ge 2$, $H = \{x \in \mathbb{R}^n : x_n > 0\}$, and let $c = -e_n$ be the negative of the last standard basis vector. For $x \ne c$ put $J(x) = c + \frac{2(x - c)}{\lVert x - c \rVert^2}$. This is the inversion in the sphere with centre $c$ and radius $\sqrt{2}$.
   - (i) $J(J(x)) = x$ and $1 - \lVert J(x) \rVert^2 = \frac{4x_n}{\lVert x - c \rVert^2}$. Hence $J$ maps $H$ one-to-one onto $B(0, 1)$ and $\overline{H}$ one-to-one onto $C(0, 1) - \{c\}$.
   - (ii) For $y \in H$, $x \in \overline{H}$, $x \ne y$, the Green function $\mathfrak{G}_H$ of the half-space and that of the ball are related by $\mathfrak{G}_H(x, y) = \bigl(\frac{2}{\lVert x - c \rVert\lVert y - c \rVert}\bigr)^{n-2}\mathfrak{G}_{B(0, 1)}(J(x), J(y))$.
   - (iii) Let $u : B(0, 1) \to \mathbb{R}$ be twice continuously differentiable. Then $u$ is harmonic on $B(0, 1)$ if and only if the function with value $\lVert x - c \rVert^{2-n}u(J(x))$ at $x$ is harmonic on $H$.

For $n = 2$, $\operatorname{Kel}_Ru(x) = u(x^*)$.
:::

## 직관

공의 바깥은 끝이 없어서 다루기 어렵습니다. 뒤집기는 구면을 그대로 둔 채 안과 밖을 바꿉니다. 아주 먼 곳은 원점 바로 옆으로 오고, 구면 가까이의 점은 구면 반대편의 가까운 점으로 갑니다. 그러면 "무한대에서 어떻게 되는가"라는 물음이 "원점에서 어떻게 되는가"라는 물음으로 바뀌고, 그것은 [[removable-singularity-in-rn|ℝⁿ 의 조화함수의 제거가능 특이점]]이 답합니다.

평면에서는 뒤집기와 합성하기만 해도 조화함수가 조화함수로 갑니다. 삼차원부터는 그것으로 모자라고, 거리의 거듭제곱을 곱해야 합니다. 왜 하필 $\lVert x \rVert^{2-n}$일까요? 상수함수 $1$을 옮긴 결과도 조화여야 하는데, 거리만의 함수 가운데 상수가 아닌 조화함수는 기본해의 일차식뿐이기 때문입니다. 삼차원의 전하로 말하면, 구면 밖의 전하를 구면 안의 반사점으로 옮길 때 전하량도 $R/\lVert x \rVert$배로 줄여야 하는 것과 같은 일입니다.

무한대에서 정칙이라는 말은 $n \ge 3$과 $n = 2$에서 다르게 보입니다. 삼차원 이상에서는 무한대에서 $0$으로 가야 하지만, 평면에서는 유계이기만 하면 되고 무한대에서 $0$이 아닌 값을 가질 수도 있습니다. 그래도 켈빈 변환으로 보면 둘은 같은 조건입니다.

## 증명

:::idea
(2)는 곱과 합성의 라플라시안을 바로 계산하면 일계 도함수의 항이 서로 지워집니다. (3)과 (4)는 원점의 둘레에서 매끄러운 함수의 크기를 뒤집기로 옮겨 적은 것입니다. (6)은 거리의 식 (1)의 (ii)를 그린 함수의 식에 넣습니다.
:::

:::hint
$v(x) = u(x^*)$로 두면 $\operatorname{lap}v$에는 $\operatorname{lap}u$의 항과 $\operatorname{grad}u$의 항이 나옵니다. 뒤의 것은 무엇으로 지워야 합니까?
:::

:::hint
(4)에서는 $\operatorname{Kel}_Ru$를 원점까지 늘린 함수를 $V$라 하고 $V(x^*) - V(0)$의 크기를 어림해 보십시오.
:::

:::proof
**(1).** (i) $\lVert x^* \rVert = R^2/\lVert x \rVert$이므로 $(x^*)^* = \frac{R^2}{\lVert x^* \rVert^2}x^* = \frac{\lVert x \rVert^2}{R^2} \cdot \frac{R^2}{\lVert x \rVert^2}x = x$이다. $x^* = x$는 $R^2 = \lVert x \rVert^2$과 같다. (ii) 양변을 제곱한 왼쪽은
$$
\begin{aligned}
&\frac{R^4}{\lVert x \rVert^2} - \frac{2R^4\langle x, y \rangle}{\lVert x \rVert^2\lVert y \rVert^2} + \frac{R^4}{\lVert y \rVert^2} \\
&\quad = \frac{R^4\lVert x - y \rVert^2}{\lVert x \rVert^2\lVert y \rVert^2}
\end{aligned}
$$
이다. (iii) 뒤집기는 $\mathbb{R}^n - \{0\}$에서 매끄럽고 자신의 역이므로 $U^*$는 연속사상에 의한 $U$의 역상이고 열린집합이다. 또
$$
\begin{aligned}
&\operatorname{Kel}_R(\operatorname{Kel}_Ru)(x) \\
&\ = \Bigl(\frac{R}{\lVert x \rVert}\Bigr)^{n-2}\Bigl(\frac{R}{\lVert x^* \rVert}\Bigr)^{n-2}u(x) \\
&\ = u(x)
\end{aligned}
$$
이다. 매끄러움은 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 연산]]의 (2)와 (5)이다.

**(2).** $\rho = \lVert x \rVert$, $v(x) = u(x^*)$, $s(x) = (R/\rho)^{n-2}$으로 두면 $\operatorname{Kel}_Ru = sv$이다. $x^*$의 $j$번째 성분 $x_j^* = R^2x_j\rho^{-2}$에 대하여
$$
\begin{gathered}
\partial_ix_j^* = \frac{R^2}{\rho^2}\Bigl(\delta_{ij} - \frac{2x_ix_j}{\rho^2}\Bigr), \\
\sum_{i=1}^n(\partial_ix_j^*)(\partial_ix_k^*) = \frac{R^4}{\rho^4}\,\delta_{jk}
\end{gathered}
$$
이다($\delta_{ij}$는 $i = j$이면 $1$, 아니면 $0$). 조화함수의 (5)에 의해 $\operatorname{lap}(\rho^{-2}) = (8 - 2n)\rho^{-4}$이고 $\partial_j(\rho^{-2}) = -2x_j\rho^{-4}$이므로
$$
\begin{aligned}
\operatorname{lap}(x_j^*) &= R^2\bigl((8 - 2n) - 4\bigr)x_j\rho^{-4} \\
&= -2(n - 2)R^2x_j\rho^{-4}
\end{aligned}
$$
이다. 아래에서 $\operatorname{lap}u$와 $\partial_ju$는 $x^*$에서의 값이다. 합성의 미분법에 의해
$$
\begin{aligned}
&\operatorname{lap}v(x) = \frac{R^4}{\rho^4}\operatorname{lap}u \\
&\quad - \frac{2(n - 2)R^2}{\rho^4}\sum_{j=1}^nx_j\,\partial_ju
\end{aligned}
$$
이다. 여기서 이계 편도함수의 항은 위의 둘째 등식에 의해 $j = k$인 것만 남는다.

$s$는 조화함수의 (5)에 의해 조화이고 $\operatorname{grad}s(x) = -(n - 2)R^{n-2}\rho^{-n}x$이다. 또
$$
\begin{aligned}
&\sum_{i=1}^nx_i\,\partial_iv(x) \\
&\ = \frac{R^2}{\rho^2}\sum_{j=1}^n\Bigl(x_j - \frac{2\rho^2x_j}{\rho^2}\Bigr)\partial_ju \\
&\ = -\frac{R^2}{\rho^2}\sum_{j=1}^nx_j\,\partial_ju
\end{aligned}
$$
이므로
$$
\begin{aligned}
&2\langle \operatorname{grad}s, \operatorname{grad}v \rangle(x) \\
&\quad = \frac{2(n - 2)R^n}{\rho^{n+2}}\sum_{j=1}^nx_j\,\partial_ju
\end{aligned}
$$
이다. $\operatorname{lap}(sv) = s\operatorname{lap}v + 2\langle \operatorname{grad}s, \operatorname{grad}v \rangle + v\operatorname{lap}s$에 넣으면 일계 편도함수의 항이 지워지고 $\frac{R^{n-2}}{\rho^{n-2}} \cdot \frac{R^4}{\rho^4}\operatorname{lap}u$가 남는다. 뒤의 말은 뒤집기가 $U^*$를 $U$ 위로 옮긴다는 것에서 나온다.

**(3).** $\operatorname{Kel}_Ru$는 $a > 0$이면 $0 < \lVert x \rVert < R^2/a$에서, $a = 0$이면 $\mathbb{R}^n - \{0\}$에서 조화이다.

(가)⇒(다). 늘린 함수는 $0$의 둘레의 어떤 공 $C(0, s)$에서 유계이므로 $|\operatorname{Kel}_Ru| \le A$인 $A$가 있다. $\lVert x \rVert \ge R^2/s$이면 $0 < \lVert x^* \rVert \le s$이고, (1)의 (iii)에 의해 $|u(x)| = (R/\lVert x \rVert)^{n-2}|\operatorname{Kel}_Ru(x^*)| \le AR^{n-2}\lVert x \rVert^{2-n}$이다.

(다)⇒(나). $n \ge 3$이면 $\lVert x \rVert^{2-n} \to 0$이고 $n = 2$이면 $\ln\lVert x \rVert \to \infty$이다.

(나)⇒(가). $z \to 0$이면 $\lVert z^* \rVert \to \infty$이다. $n \ge 3$이면 $\lVert z \rVert^{n-2}\operatorname{Kel}_Ru(z) = R^{n-2}u(z^*) \to 0$이다. $n = 2$이면 $\ln\lVert z \rVert = 2\ln R - \ln\lVert z^* \rVert$이므로 $\operatorname{Kel}_Ru(z)/\ln\lVert z \rVert = u(z^*)/(2\ln R - \ln\lVert z^* \rVert) \to 0$이다. ℝⁿ 의 조화함수의 제거가능 특이점의 (1)에 의해 (가)가 성립한다.

**(4).** $V$를 $\operatorname{Kel}_Ru$를 $0$까지 늘린 조화함수라 하고 $\alpha = R^{n-2}V(0)$으로 둔다. $u(x) = (R/\lVert x \rVert)^{n-2}V(x^*)$이므로 $\lVert x \rVert^{n-2}u(x) = R^{n-2}V(x^*) \to \alpha$이고
$$
\begin{gathered}
w(x) = \Bigl(\frac{R}{\lVert x \rVert}\Bigr)^{n-2}g(x^*), \\
g(z) = V(z) - V(0)
\end{gathered}
$$
이다. $b > a$라 하자. $\lVert x \rVert \ge b$이면 $x^*$는 $V$의 정의역에 포함되는 닫힌 공 $C(0, R^2/b)$에 든다. 조화함수는 [[weyl-lemma|바일의 보조정리]]의 (4)에 의해 매끄러우므로 이 공에서 $\lVert \operatorname{grad}V \rVert \le A$인 $A$가 있고, [[mean-value-inequality|평균값 부등식]]의 (4)에 의해 $|g(x^*)| \le A\lVert x^* \rVert = AR^2/\lVert x \rVert$이다. 첫 어림을 얻는다. $x$에서의 값이 $g(x^*)$인 함수의 그래디언트는 (2)의 첫 식에 의해
$$
\frac{R^2}{\lVert x \rVert^2}\Bigl(\eta - \frac{2\langle x, \eta \rangle}{\lVert x \rVert^2}x\Bigr)
$$
이고 $\eta = \operatorname{grad}V(x^*)$이다. 괄호 안은 $\eta$를 초평면에 대해 반사한 벡터이므로 노름이 $\lVert \eta \rVert$이다. 따라서 곱의 미분법에 의해
$$
\begin{aligned}
&\lVert \operatorname{grad}w(x) \rVert \\
&\ \le \frac{R^{n-2}}{\lVert x \rVert^{n-2}} \cdot \frac{AR^2}{\lVert x \rVert^2} \\
&\qquad + \frac{(n - 2)R^{n-2}}{\lVert x \rVert^{n-1}} \cdot \frac{AR^2}{\lVert x \rVert}
\end{aligned}
$$
이고 오른쪽은 $(n - 1)AR^n\lVert x \rVert^{-n}$이다. 나머지는 $u = w + \alpha\lVert x \rVert^{2-n}$과 $\lVert \operatorname{grad}(\lVert x \rVert^{2-n}) \rVert = (n - 2)\lVert x \rVert^{1-n}$, 그리고 $\lVert x \rVert \ge b$에서 $\lVert x \rVert^{-1} \le b^{-1}$이라는 것에서 나온다. $n = 2$이면 $\alpha\lVert x \rVert^{2-n}$은 상수 $\alpha$이다.

**(5).** $P(\lambda x) = \lambda^kP(x)$이므로 $P(x^*) = R^{2k}\lVert x \rVert^{-2k}P(x)$이고 첫 식을 얻는다. $P$는 조화이므로 (2)에 의해 왼쪽이 조화이고, $R^{n-2+2k}$는 $0$이 아닌 상수이다.

**(6).** $z = x - c$로 쓰면 $J(x) - c$는 $R^2 = 2$인 뒤집기로 $z$를 옮긴 것이다. (i) 첫 식은 (1)의 (i)이다. $\langle c, z \rangle = -x_n - 1$이므로
$$
\begin{aligned}
&\lVert J(x) \rVert^2 \\
&\ = 1 + \frac{4\langle c, z \rangle}{\lVert z \rVert^2} + \frac{4}{\lVert z \rVert^2} \\
&\ = 1 - \frac{4x_n}{\lVert z \rVert^2}
\end{aligned}
$$
이다. $J$는 $\mathbb{R}^n - \{c\}$에서 자신의 역이고 $c \notin \overline{H}$이므로, $x_n$의 부호와 $1 - \lVert J(x) \rVert^2$의 부호가 같다는 것에서 뒤의 말이 나온다.

(ii) $d_x = \lVert x - c \rVert$, $d_y = \lVert y - c \rVert$, $X = J(x)$, $Y = J(y)$라 하자. (1)의 (ii)에 의해 $\lVert X - Y \rVert = 2\lVert x - y \rVert/(d_xd_y)$이다. 공의 그린 함수의 $\gamma_1$은 $\gamma_1(X, Y) = \lVert X - Y \rVert^2 + (1 - \lVert X \rVert^2)(1 - \lVert Y \rVert^2)$을 만족하므로 (i)에 의해
$$
\begin{aligned}
\gamma_1(X, Y) &= \frac{4\lVert x - y \rVert^2 + 16x_ny_n}{d_x^2d_y^2} \\
&= \frac{4\lVert x - y^\vee \rVert^2}{d_x^2d_y^2}
\end{aligned}
$$
이다. 여기서 $y^\vee = (y', -y_n)$이고 $\lVert x - y^\vee \rVert^2 = \lVert x - y \rVert^2 + 4x_ny_n$이다. $n = 2$이면 공의 그린 함수의 (1)에 의해 $\mathfrak{G}_{B(0, 1)}(X, Y) = \frac{1}{4\pi}\ln(\lVert x - y \rVert^2/\lVert x - y^\vee \rVert^2)$이고 이것이 $\mathfrak{G}_H(x, y)$이다. $n \ge 3$이면
$$
\begin{aligned}
&\lVert X - Y \rVert^{2-n} - \gamma_1(X, Y)^{(2-n)/2} \\
&\ = \Bigl(\frac{d_xd_y}{2}\Bigr)^{n-2}\bigl(\lVert x - y \rVert^{2-n} \\
&\qquad\qquad - \lVert x - y^\vee \rVert^{2-n}\bigr)
\end{aligned}
$$
이고 양변에 $-\frac{1}{(n-2)n\kappa_n}$을 곱하면 된다.

(iii) $z$의 함수 $u(c + \cdot)$의 $R = \sqrt{2}$인 켈빈 변환은 $z$에서 $(\sqrt{2}/\lVert z \rVert)^{n-2}u(J(c + z))$이다. (2)와 (i), 그리고 평행이동이 조화를 지킨다는 것에서 나온다.
:::

## 예시와 반례

:::example[공의 바깥의 디리클레 문제]
삼차원에서 단위 공의 표면의 온도가 $g(y) = y_3^2$이고 먼 곳의 온도가 $0$일 때 공 바깥의 온도를 구해 봅시다. 공 안에서 같은 경계값을 가지는 조화함수는 $h(x) = x_3^2 - \frac{1}{3}\lVert x \rVert^2 + \frac{1}{3}$입니다. 구면에서는 $x^* = x$이고 $R/\lVert x \rVert = 1$이므로 $\operatorname{Kel}_1h$도 구면에서 $g$와 같습니다. $h$가 원점에서 매끄러우므로 $\operatorname{Kel}_1h$는 무한대에서 정칙이고, 답은
$$
\begin{aligned}
&\operatorname{Kel}_1h(x) \\
&\quad = \frac{1}{3\lVert x \rVert} + \frac{x_3^2 - \frac{1}{3}\lVert x \rVert^2}{\lVert x \rVert^5}
\end{aligned}
$$
입니다. $x = (0, 0, 2)$에서 값은 $\frac{1}{6} + \frac{1}{12} = \frac{1}{4}$입니다. 안쪽 문제를 한 번 풀면 바깥 문제도 풀립니다.
:::

:::example[고른 전기장 속의 도체 공]
$n \ge 2$에서 $P(x) = x_1$은 조화인 일차 동차다항식이고 $\operatorname{Kel}_1P(x) = x_1\lVert x \rVert^{-n}$입니다. 그래서
$$
u(x) = x_1 - \frac{x_1}{\lVert x \rVert^n}
$$
은 $\lVert x \rVert > 1$에서 조화이고 구면에서 $0$이며 먼 곳에서 $x_1$에 가깝습니다. 고른 전기장 안에 접지한 도체 공을 놓았을 때의 퍼텐셜입니다.
:::

:::counterexample[거리의 거듭제곱을 곱하지 않으면]
$n \ge 3$에서 $u(x) = x_1$과 뒤집기($R = 1$)를 합성하기만 한 $v(x) = x_1/\lVert x \rVert^2$의 라플라시안은 $-2(n - 2)x_1\lVert x \rVert^{-4}$이므로 조화가 아닙니다. $n = 2$이면 이 값이 $0$입니다.
:::

:::counterexample[무한대에서 유계이지만 정칙이 아닌 함수]
$n \ge 3$이면 상수함수 $1$은 유계인 조화함수이지만 무한대에서 정칙이 아닙니다. 켈빈 변환이 $(R/\lVert x \rVert)^{n-2}$이고 원점에서 한없이 커지기 때문입니다. $n = 2$이면 상수함수는 무한대에서 정칙입니다. 평면의 $\ln\lVert x \rVert$는 정칙이 아닙니다.
:::

## 확인 질문

:::check[$n = 1$이면 켈빈 변환은 무엇입니까?]
$\operatorname{Kel}_Ru(x) = \frac{|x|}{R}u\bigl(\frac{R^2}{x}\bigr)$입니다. $x > 0$에서 $u(x) = \alpha + \beta x$이면 $\operatorname{Kel}_Ru(x) = \frac{\alpha}{R}x + \beta R$이므로 일차함수가 일차함수로 가고, 기울기와 상수항의 자리가 바뀝니다.
:::

:::check[$u$가 $\lVert x \rVert > a$에서 조화이고 $n = 3$이며 무한대에서 $0$으로 갑니다. $u(x)$가 $\lVert x \rVert^{-1/2}$처럼 줄어들 수 있습니까?]
없습니다. (3)과 (4)에 의해 $|u(x)| \le C'\lVert x \rVert^{-1}$이어야 합니다. $0$으로 가기만 하면 적어도 $\lVert x \rVert^{-1}$의 빠르기로 줄어듭니다.
:::
