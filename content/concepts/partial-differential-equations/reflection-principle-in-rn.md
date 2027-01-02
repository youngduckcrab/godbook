---
title: ℝⁿ 의 반사 원리
title_en: The Reflection Principle in ℝⁿ
aliases: [조화함수의 반사 원리, 홀함수로 늘리기, 짝함수로 늘리기, Schwarz reflection principle, odd reflection, even reflection]
kind: theorem
field: partial-differential-equations
msc: ["31B05", "35J05", "35B65"]
level: grad
summary: "초평면에서 0 인 조화함수는 반대편에 부호를 바꾸어 옮기면 조화함수로 늘어나고, 초평면에서 법선도함수가 0 이면 부호를 바꾸지 않고 옮겨 늘어난다. 구면에서 0 이면 켈빈 변환으로 늘린다. 그래서 평평한 경계에서 0 인 조화함수는 그 경계까지 모든 편도함수를 갖는다."
requires: [harmonic-function-in-rn, kelvin-transform, open-set-in-metric-space, converse-of-mean-value-property, orthogonal-matrix, divergence-theorem-on-balls-in-rn, spherical-mean-in-rn, poisson-kernel-of-a-ball, weyl-lemma, parameter-integrals-over-open-sets, maximum-principle-on-a-compact-set, fundamental-theorem-of-calculus-first-form]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Reflection Principle 절(label laplace_refl_pr), laplace.tex:3580–3674"
    checked: original
    note: "출처의 정리가 (1)이다. 출처는 초평면 위의 점을 중심으로 하는 공에서 디리클레 문제의 해를 푸아송 적분으로 적고 그것이 초평면에서 0 임을 셈한다. 이 항목의 (1)은 초평면 위의 점에서 평균값 성질을 바로 확인하고, 출처와 비슷한 길은 (3)의 증명에 쓴다."
  - ref: lebl-guide-complex-analysis
    loc: "7.3.2소절 Schwarz reflection principle, Theorem 7.3.3 (p.186), Exercise 7.3.7 (p.187)"
    checked: original
    note: "Theorem 7.3.3 이 평면에서의 (1)이다. 홀함수로 늘린 함수가 실수축의 점에서 평균값 성질을 가진다는 것을 바로 확인하는 증명이 이 항목과 같다. Exercise 7.3.7 은 단위원에 대한 반사로, n = 2 일 때의 (3)을 원판 안쪽에서 바깥쪽으로 늘리는 꼴로 적은 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $x = (x', x_n)$으로 쓰고 $x' \in \mathbb{R}^{n-1}$은 앞의 $n - 1$개의 좌표이며 $x^\vee = (x', -x_n)$이다($n = 1$이면 $x'$은 없고 $x^\vee = -x$이다). 조화함수는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]], $\operatorname{Kel}_R$과 $U^*$는 [[kelvin-transform|켈빈 변환]]의 것이다.

(1), (2), (4)에서 $U \subseteq \mathbb{R}^n$은 [[open-set-in-metric-space|열린집합]]이고 $x \in U$이면 $x^\vee \in U$라 한다.
$$
\begin{aligned}
U_+ &= \{x \in U : x_n > 0\}, \\
U_0 &= \{x \in U : x_n = 0\}, \\
U_- &= \{x \in U : x_n < 0\}
\end{aligned}
$$
으로 쓴다. $u : U_+ \cup U_0 \to \mathbb{R}$는 연속이고 $U_+$에서 조화이다.

1. (**디리클레 조건과 홀함수**) $U_0$에서 $u = 0$이라 하자. $U_+ \cup U_0$에서 $\tilde{u}(x) = u(x)$, $U_-$에서 $\tilde{u}(x) = -u(x^\vee)$로 정한 $\tilde{u} : U \to \mathbb{R}$는 $U$에서 조화이다.
2. (**노이만 조건과 짝함수**) $U_0$의 모든 점 $q$에 대하여 $x \in U_+$가 $q$로 갈 때 $\partial_nu(x) \to 0$이라 하자. $U_+ \cup U_0$에서 $\hat{u}(x) = u(x)$, $U_-$에서 $\hat{u}(x) = u(x^\vee)$로 정한 $\hat{u} : U \to \mathbb{R}$는 $U$에서 조화이다.
3. (**구면에 대한 반사**) $R > 0$이고 $W \subseteq \mathbb{R}^n - \{0\}$이 열린집합이며 $W^* = W$라 하자. $u : \{x \in W : \lVert x \rVert \ge R\} \to \mathbb{R}$가 연속이고 $\lVert x \rVert > R$에서 조화이며 $\lVert x \rVert = R$에서 $0$이면, $\lVert x \rVert \ge R$에서 $\tilde{u} = u$, $\lVert x \rVert < R$에서 $\tilde{u} = -\operatorname{Kel}_Ru$로 정한 $\tilde{u} : W \to \mathbb{R}$는 $W$에서 조화이다. $\lVert x \rVert \le R$에서 주어진 $u$를 바깥으로 늘릴 때도 같다.
4. (**평평한 경계까지의 매끄러움**) (1)이나 (2)의 가정이 성립하면, 편미분의 목록 $\tau = (j_1, \dots, j_m)$마다 $U_+$의 함수 $\partial_\tau u = \partial_{j_1}\cdots\partial_{j_m}u$는 $U_+ \cup U_0$의 연속함수로 늘어난다. $\tau$에 나오는 $n$의 개수를 $k$라 하면 $U_0$에서 그 값은, (1)의 경우 $k$가 짝수일 때 $0$이고 (2)의 경우 $k$가 홀수일 때 $0$이다.

(1)–(4)에서 $U$와 $W$는 연결이 아니어도 된다. $n = 2$이면 (1)은 평면의 [[converse-of-mean-value-property|평균값 성질의 역]]의 (5)이다.
:::

:::english
Let $n$ be a natural number. Write $x = (x', x_n)$, where $x' \in \mathbb{R}^{n-1}$ consists of the first $n - 1$ coordinates, and $x^\vee = (x', -x_n)$ (for $n = 1$ there is no $x'$ and $x^\vee = -x$). Harmonic functions are those of the entry on harmonic functions on $\mathbb{R}^n$; $\operatorname{Kel}_R$ and $U^*$ are those of the entry on the Kelvin transform.

In (1), (2) and (4), $U \subseteq \mathbb{R}^n$ is an open set such that $x \in U$ implies $x^\vee \in U$. Write $U_+$, $U_0$, $U_-$ for the sets of points $x$ of $U$ with $x_n > 0$, $x_n = 0$, $x_n < 0$. The function $u : U_+ \cup U_0 \to \mathbb{R}$ is continuous, and harmonic on $U_+$.

1. (**Dirichlet condition and odd extension**) Let $u = 0$ on $U_0$. The function $\tilde{u} : U \to \mathbb{R}$ defined by $\tilde{u}(x) = u(x)$ on $U_+ \cup U_0$ and $\tilde{u}(x) = -u(x^\vee)$ on $U_-$ is harmonic on $U$.
2. (**Neumann condition and even extension**) Suppose that for every point $q$ of $U_0$, $\partial_nu(x) \to 0$ as $x \in U_+$ tends to $q$. The function $\hat{u} : U \to \mathbb{R}$ defined by $\hat{u}(x) = u(x)$ on $U_+ \cup U_0$ and $\hat{u}(x) = u(x^\vee)$ on $U_-$ is harmonic on $U$.
3. (**Reflection in a sphere**) Let $R > 0$ and let $W \subseteq \mathbb{R}^n - \{0\}$ be open with $W^* = W$. If $u : \{x \in W : \lVert x \rVert \ge R\} \to \mathbb{R}$ is continuous, harmonic for $\lVert x \rVert > R$, and $0$ for $\lVert x \rVert = R$, then $\tilde{u} : W \to \mathbb{R}$ defined by $\tilde{u} = u$ for $\lVert x \rVert \ge R$ and $\tilde{u} = -\operatorname{Kel}_Ru$ for $\lVert x \rVert < R$ is harmonic on $W$. The same holds when a function given for $\lVert x \rVert \le R$ is extended outwards.
4. (**Smoothness up to a flat boundary**) Under the hypotheses of (1) or (2), for every list $\tau = (j_1, \dots, j_m)$ of partial derivatives the function $\partial_\tau u = \partial_{j_1}\cdots\partial_{j_m}u$ on $U_+$ extends to a continuous function on $U_+ \cup U_0$. Let $k$ be the number of times $n$ occurs in $\tau$. The value of the extension on $U_0$ is $0$ in case (1) if $k$ is even, and $0$ in case (2) if $k$ is odd.

In (1)–(4), $U$ and $W$ need not be connected. For $n = 2$, (1) is statement (5) of the entry on the converse of the mean value property in the plane.
:::

## 직관

벽의 온도를 $0$도로 유지하는 방이 있습니다. 벽 너머에 방의 거울상을 만들고 온도의 부호를 뒤집어 놓으면, 벽에서는 양쪽이 정확히 상쇄되어 $0$도가 됩니다. 이제 벽을 없애도 아무것도 달라지지 않습니다. 벽이 하던 일을 거울상이 하고 있기 때문입니다. 단열된 벽이라면 부호를 뒤집지 않은 거울상을 놓습니다. 양쪽의 온도가 같으니 벽을 건너 흐르는 열이 없습니다.

얻는 것은 무엇일까요? 벽에 붙은 점이 두 배로 커진 방의 안쪽 점이 됩니다. 안쪽에서 조화함수는 매끄러우므로 벽까지도 매끄럽습니다. 경계에서의 어림을 안쪽의 어림으로 바꾸는 가장 간단한 방법입니다. 거울이 구면이면 거울상의 자리와 크기는 켈빈 변환이 정합니다.

## 증명

:::idea
(1)에서는 늘린 함수가 연속이라는 것과 점마다 작은 반지름에서 평균값 성질을 가진다는 것만 보이면 됩니다. (2)는 $\partial_nu$에 (1)을 쓰고 다시 적분합니다. (3)은 구면에 직교하는 공에서 디리클레 문제를 풀고 해의 유일성을 씁니다.
:::

:::hint
$q \in U_0$이면 $\tilde{u}(q + r\omega)$와 $\tilde{u}(q + r\omega^\vee)$는 어떤 관계입니까?
:::

:::hint
(3)에서는 중심이 $q'$이고 반지름이 $s$인 공이 $\lVert q' \rVert^2 = R^2 + s^2$을 만족하면 뒤집기로 자기 자신에 옮겨진다는 것을 확인해 보십시오.
:::

:::proof
**(1).** $u$가 $U_0$에서 $0$이므로 $\tilde{u}$는 연속이다. 반사는 [[orthogonal-matrix|직교행렬]]의 사상이므로 $\tilde{u}$는 $U_-$에서도 조화이다. $q \in U_+ \cup U_-$이면 $q$를 중심으로 하는 작은 공이 $U_+$나 $U_-$에 들므로 [[divergence-theorem-on-balls-in-rn|공 위의 발산 정리와 구면 평균의 도함수]]의 (3)에 의해 작은 모든 반지름에서 평균값 성질이 성립한다. $q \in U_0$이고 $C(q, r) \subseteq U$이면, $f(\omega) = \tilde{u}(q + r\omega)$는 $f(\omega^\vee) = -f(\omega)$를 만족한다. [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)에 의해 $\mathsf{m}(f) = -\mathsf{m}(f)$이므로 $\mathsf{m}(f) = 0 = \tilde{u}(q)$이다. [[poisson-kernel-of-a-ball|공의 푸아송 핵]]의 (4)에 의해 $\tilde{u}$는 조화이다.

**(2).** $u$는 $U_+$에서 매끄러우므로([[weyl-lemma|바일의 보조정리]]의 (4)) $\partial_nu$는 $U_+$에서 조화이다. $U_+$에서 $\partial_nu$, $U_0$에서 $0$인 함수는 가정에 의해 $U_+ \cup U_0$에서 연속이므로, (1)에 의해 그것을 홀함수로 늘린 $V : U \to \mathbb{R}$는 조화이다.

$\hat{u}$는 연속이고 $U_+ \cup U_-$에서 조화이다. $q \in U_0$이라 하고 $\delta > 0$을
$$
\begin{aligned}
Q = \{x : {} &|x_i - q_i| < \delta \ (i < n), \\
&|x_n| < 2\delta\}
\end{aligned}
$$
가 $U$에 포함되도록 잡는다. $x \in Q$이고 $0 < t < x_n$이면 $u(x', x_n) - u(x', t) = \int_t^{x_n}V(x', \sigma)\,d\sigma$이고, $t \to 0$으로 보내면 $\hat{u}(x) = \hat{u}(x', 0) + \int_0^{x_n}V(x', \sigma)\,d\sigma$이다. $x_n < 0$이면 $V$가 홀함수이므로 $\int_0^{x_n}V(x', \sigma)\,d\sigma = \int_0^{-x_n}V(x', \sigma)\,d\sigma$이고 $\hat{u}(x) = \hat{u}(x^\vee)$이므로 같은 식이 성립한다. 이 식에서 $x_n = \delta$로 둔 것을 빼고 적분의 변수를 바꾸면 $Q$의 모든 점에서
$$
\begin{aligned}
&\hat{u}(x) = u(x', \delta) \\
&\ + (x_n - \delta) \\
&\quad \cdot \int_0^1V\bigl(x', \delta + s(x_n - \delta)\bigr)\,ds
\end{aligned}
$$
이다. $u(x', \delta)$는 $x'$의 매끄러운 함수이다. $V$는 매끄럽고 그 편도함수는 콤팩트 집합에서 유계이므로 [[parameter-integrals-over-open-sets|열린집합 위의 적분과 매개변수]]의 (3)에 의해 적분도 $x$의 매끄러운 함수이다. 따라서 $\hat{u}$는 $Q$에서 두 번 연속미분가능하고 $\operatorname{lap}\hat{u}$는 연속이다. $x_n \ne 0$인 점에서 $\operatorname{lap}\hat{u} = 0$이고 $Q$의 점은 모두 그런 점들의 극한이므로 $Q$에서 $\operatorname{lap}\hat{u} = 0$이다.

**(3).** $\lVert x \rVert \ge R$에서 주어졌다고 하자(반대의 경우는 부등호만 바꾼다). $\lVert x \rVert = R$이면 $x^* = x$이므로 $\tilde{u}$는 연속이고, 켈빈 변환의 (2)에 의해 $\lVert x \rVert \ne R$인 점의 둘레에서 조화이다. 켈빈 변환의 (1)에서 $\operatorname{Kel}_R(\operatorname{Kel}_Ru) = u$이므로 $W$ 전체에서 $\tilde{u} = -\operatorname{Kel}_R\tilde{u}$이다.

$q \in W$이고 $\lVert q \rVert = R$라 하자. $s > 0$에 대하여 $q' = \frac{\sqrt{R^2 + s^2}}{R}q$로 두면 $\lVert q' \rVert^2 = R^2 + s^2$이고 $\lVert q - q' \rVert = \sqrt{R^2 + s^2} - R < s$이다. $s$를 작게 잡아 $C(q', s) \subseteq W$이게 한다. $x \ne 0$이면 $\lVert x - q' \rVert \le s$는
$$
\lVert x \rVert^2 - 2\langle x, q' \rangle + R^2 \le 0
$$
과 같다. 왼쪽을 $N(x)$라 하면
$$
\begin{aligned}
N(x^*) &= \frac{R^4}{\lVert x \rVert^2} - \frac{2R^2\langle x, q' \rangle}{\lVert x \rVert^2} + R^2 \\
&= \frac{R^2}{\lVert x \rVert^2}N(x)
\end{aligned}
$$
이므로 뒤집기는 $C(q', s)$, $B(q', s)$와 그 구면을 저마다 자기 자신으로 옮긴다.

공의 푸아송 핵의 (2)에 의해 $C(q', s)$에서 연속이고 $B(q', s)$에서 조화이며 구면에서 $\tilde{u}$와 같은 $h$가 있다. $-\operatorname{Kel}_Rh$도 $C(q', s)$에서 연속이고 $B(q', s)$에서 조화이며, 구면에서 $-\operatorname{Kel}_R\tilde{u} = \tilde{u}$이다. 해는 하나이므로 $h = -\operatorname{Kel}_Rh$이고, $\lVert x \rVert = R$인 점에서 $h = -h$, 곧 $h = 0$이다.

콤팩트 집합 $\{x \in C(q', s) : \lVert x \rVert \ge R\}$를 생각한다. 이 집합의 점 가운데 $\lVert x - q' \rVert < s$이고 $\lVert x \rVert > R$인 것은 내부의 점이므로, 경계의 점은 $\partial B(q', s)$에 들거나 $\lVert x \rVert = R$를 만족한다. 어느 쪽에서도 $h = \tilde{u}$이고 둘은 내부에서 조화이므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)에 의해 이 집합에서 $h = \tilde{u}$이다. $\{x \in C(q', s) : \lVert x \rVert \le R\}$에서도 같다. 따라서 $q$의 둘레에서 $\tilde{u} = h$는 조화이다.

**(4).** $\tilde{u}$와 $\hat{u}$는 $U$에서 조화이므로 매끄럽고, $U_+$에서 $u$와 같다. 따라서 $\partial_\tau\tilde{u}$나 $\partial_\tau\hat{u}$를 $U_+ \cup U_0$으로 제한한 것이 찾는 연속함수이다. $\tilde{u}(x^\vee) = -\tilde{u}(x)$를 $\tau$로 편미분하면 $(-1)^k(\partial_\tau\tilde{u})(x^\vee) = -\partial_\tau\tilde{u}(x)$이다. $x \in U_0$이고 $k$가 짝수이면 $\partial_\tau\tilde{u}(x) = -\partial_\tau\tilde{u}(x)$이므로 $0$이다. $\hat{u}(x^\vee) = \hat{u}(x)$에서는 $(-1)^k(\partial_\tau\hat{u})(x^\vee) = \partial_\tau\hat{u}(x)$이므로 $k$가 홀수일 때 $0$이다.
:::

## 예시와 반례

:::example[반공에서 디리클레 문제 풀기]
삼차원의 반공 $\{x : \lVert x \rVert < 1,\ x_3 > 0\}$에서 평평한 면의 값은 $0$, 반구면의 값은 $g(y) = y_3^3$인 조화함수를 구해 봅시다. 홀함수로 늘린 경계값은 구면 전체에서 $y_3^3$이므로 공의 문제를 풀면 됩니다. $\operatorname{lap}(x_3^3) = 6x_3$이고 $\operatorname{lap}(\lVert x \rVert^2x_3) = 10x_3$이므로 $x_3^3 - \frac{3}{5}\lVert x \rVert^2x_3$은 조화이고, 구면에서 $y_3^3 - \frac{3}{5}y_3$입니다. 따라서
$$
u(x) = x_3^3 - \frac{3}{5}\lVert x \rVert^2x_3 + \frac{3}{5}x_3
$$
입니다. $x_3 = 0$에서 정말 $0$이고, 평평한 면의 중심에서 $\partial_3u(0) = \frac{3}{5}$입니다.
:::

:::example[바깥 문제에 구면 반사 쓰기]
$n \ge 3$에서 $u(x) = 1 - \lVert x \rVert^{2-n}$은 $\lVert x \rVert \ge 1$에서 연속이고 바깥에서 조화이며 구면에서 $0$입니다. $-\operatorname{Kel}_1u(x) = -\lVert x \rVert^{2-n}(1 - \lVert x \rVert^{n-2}) = 1 - \lVert x \rVert^{2-n}$이므로, 반사한 것이 같은 식을 구면 안쪽에서 계속 쓴 것과 일치합니다.
:::

:::counterexample[경계값이 0 이 아닐 때]
$U = \mathbb{R}^n$이고 $u = 1$이면 $U_0$에서 $0$이 아닙니다. 홀함수로 늘리면 위에서 $1$, 아래에서 $-1$이라 연속도 아닙니다. 경계값이 상수 $a$이면 $u - a$를 홀함수로 늘린 뒤 $a$를 더하면 되고, 식은 $x_n < 0$에서 $2a - u(x^\vee)$입니다.
:::

:::counterexample[법선도함수가 0 이 아닐 때의 짝함수]
$u(x) = x_n$은 $x_n \ge 0$에서 매끄럽지만 $\partial_nu = 1$입니다. 짝함수로 늘리면 $|x_n|$이고 $U_0$의 점에서 미분가능하지도 않습니다. 이 함수에는 홀함수로 늘리는 (1)을 씁니다.
:::

## 확인 질문

:::check[(4)에서 $u$가 평평한 경계에서 $0$이면 $\partial_n\partial_nu$도 경계에서 $0$이라는 것을 방정식만으로 설명할 수 있습니까?]
경계에서 $u = 0$이므로 경계를 따라 미분한 $\partial_i\partial_iu$($i < n$)는 모두 $0$입니다. $\operatorname{lap}u = 0$이므로 남은 $\partial_n\partial_nu$도 $0$입니다. 다만 이 설명은 이계 편도함수가 경계까지 연속이라는 것을 먼저 알아야 쓸 수 있고, 그것을 (1)이 줍니다.
:::

:::check[경계가 휘어 있으면 이 방법이 왜 그대로 통하지 않습니까?]
경계를 평평하게 펴는 좌표변환을 하면 대개 라플라시안이 다른 계수를 가진 연산자로 바뀌어, 반사한 함수가 같은 방정식을 만족하지 않습니다. 구면은 뒤집기와 거리의 거듭제곱으로 조화함수를 조화함수로 옮길 수 있는 특별한 경우입니다.
:::
