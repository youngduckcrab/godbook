---
title: 오른쪽 변이 매끄러운 곳의 약한 해
title_en: Weak Solutions Where the Right-hand Side Is Smooth
aliases: [약한 해의 국소적 정칙성, 푸아송 방정식의 안쪽 정칙성, interior regularity for the Poisson equation]
kind: theorem
field: partial-differential-equations
msc: ["35J05", "35B65", "35D30"]
level: undergrad
summary: "푸아송 방정식을 약한 꼴로 만족하는 원소는, 오른쪽이 좋은 함수로 주어지는 열린 부분집합에서 두 번 연속미분가능한 함수가 주고, 거기서 방정식이 점마다 성립하며, 약한 기울기는 그 함수의 그래디언트이다. 평면에서는 오른쪽이 두 번 연속미분가능하면 되고, 한 변수에서는 연속이면 된다. 경계에서의 조건이나 다른 곳의 오른쪽은 상관없다."
requires: [open-set-in-metric-space, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, weak-derivative, sobolev-space-h1, second-partial-derivatives, vector-fields-and-forms, weak-solution-of-the-dirichlet-problem, harmonic-function-in-rn, smooth-map-on-a-subset, logarithmic-potential, weak-derivatives-of-classical-functions, classical-and-weak-solutions, integral-on-an-open-set, smooth-bump-functions, fundamental-theorem-of-calculus-second-form, transmission-conditions, logarithmic-cutoffs-at-a-point]
proof: full
sources:
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 A review on the Laplace equation, Corollary 1.12 (p.14), 식 (1.17)과 그 뒤의 문단 (p.14)"
    checked: original
    note: "Corollary 1.12 는 오른쪽이 0 인 경우로, 약한 뜻의 조화함수가 안에서 매끄럽다는 것이다. 이 항목은 방정식의 고전적 해 하나를 빼서 그 경우로 옮긴다. 출처는 (1.17)의 기본해 Φ 와의 합성곱 w = Φ∗f 가 −lap w = f 를 만족한다는 것도 증명 없이 적는다. 평면의 증명에서 빼는 로그 퍼텐셜이 n = 2 일 때의 이 함수이다."
  - ref: dionne-partial-differential-equations
    loc: "Local Regularity 소절의 Elliptic Regularity Theorem, elliptic.tex:5078–5085, 그리고 그 따름정리, elliptic.tex:5191–5197"
    checked: original
    note: "출처는 오른쪽이 매끄러운 열린집합에서 해가 매끄럽다는 것을 일반 타원형 작용소와 초함수 해에 대하여 진술한다. 이 항목은 라플라시안만 다루고, 평면에서는 오른쪽이 두 번 연속미분가능하다고만 가정한다. 평면의 증명에 로그 퍼텐셜을 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 되며 공집합이어도 된다. $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]], $\mathsf{D}_ju$는 [[weak-derivative|약한 도함수]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]]의 것이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고, "약한 꼴로 만족한다"는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이다.

$f \in \mathbf{L}^2(\Omega)$이고 $u \in \mathbf{H}^1(\Omega)$가 $\Omega$에서 $-\operatorname{lap} u = f$를 약한 꼴로 만족한다고 하자. $V \subseteq \Omega$는 열린집합이고, 연속함수 $f_0 \in \mathcal{R}^2(V)$가 $\operatorname{res}_Vf = J_Vf_0$을 만족한다고 하자.

**결론 (ㄱ).** 아래에서 이 말은 다음을 뜻한다. 두 번 연속미분가능한 함수 $U : V \to \mathbb{R}$로서 $U \in \mathcal{R}^2(V)$이고 $\operatorname{res}_Vu = J_VU$인 것이 정확히 하나 있다. $V$의 모든 점에서
$$
-\operatorname{lap} U = f_0
$$
이고, 모든 $j$에서 $\partial_jU \in \mathcal{R}^2(V)$이며 $\operatorname{res}_V(\mathsf{D}_ju) = J_V(\partial_jU)$이다.

1. (고전적 해가 하나 있는 곳) $V$의 모든 점 $p$에 대하여, $p \in W \subseteq V$인 열린집합 $W$와 두 번 연속미분가능하고 $W$의 모든 점에서 $-\operatorname{lap} w = f_0$인 함수 $w : W \to \mathbb{R}$가 있다고 하자. 그러면 (ㄱ)이 성립한다. 이런 $W$와 $w$마다 $U - w$는 $W$ 위의 [[harmonic-function-in-rn|조화함수]]이다. 따라서 $w$가 [[smooth-map-on-a-subset|매끄러우면]] $U$도 $W$에서 매끄럽다.
2. (평면) $n = 2$이고 $f_0$이 두 번 연속미분가능하면 (ㄱ)이 성립한다. 특히 $p \in \Omega$이고 $p$를 중심으로 하는 어떤 열린 원판 $V \subseteq \Omega$에서 $f$가 이런 $f_0$으로 주어지면, $u$는 $V$에서 $-\operatorname{lap} U = f_0$인 두 번 연속미분가능한 함수 $U$로 주어지고 $u$의 약한 기울기는 $V$에서 $\operatorname{grad} U$가 준다.
3. (한 변수) $n = 1$이면 $f_0$이 연속이라는 것만으로 (ㄱ)이 성립한다.
4. (오른쪽이 $0$인 곳) $f_0 = 0$이면 모든 $n$에서 (ㄱ)이 성립하고 $U$는 $V$ 위의 매끄러운 조화함수이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be open, possibly unbounded or empty. Let $f \in \mathbf{L}^2(\Omega)$ and let $u \in \mathbf{H}^1(\Omega)$ satisfy $-\operatorname{lap} u = f$ weakly in $\Omega$. Let $V \subseteq \Omega$ be open and let a continuous $f_0 \in \mathcal{R}^2(V)$ satisfy $\operatorname{res}_Vf = J_Vf_0$.

**Conclusion (ㄱ).** Below this means the following. There is exactly one twice continuously differentiable $U : V \to \mathbb{R}$ with $U \in \mathcal{R}^2(V)$ and $\operatorname{res}_Vu = J_VU$. At every point of $V$
$$
-\operatorname{lap} U = f_0,
$$
and for every $j$ we have $\partial_jU \in \mathcal{R}^2(V)$ and $\operatorname{res}_V(\mathsf{D}_ju) = J_V(\partial_jU)$.

1. (Where one classical solution exists) Suppose that for every $p \in V$ there are an open set $W$ with $p \in W \subseteq V$ and a twice continuously differentiable $w : W \to \mathbb{R}$ with $-\operatorname{lap} w = f_0$ on $W$. Then (ㄱ) holds. For every such $W$ and $w$ the function $U - w$ is harmonic on $W$. Hence if $w$ is smooth, so is $U$ on $W$.
2. (The plane) If $n = 2$ and $f_0$ is twice continuously differentiable, then (ㄱ) holds. In particular, if $p \in \Omega$ and $f$ is given by such an $f_0$ on some open disc $V \subseteq \Omega$ centred at $p$, then $u$ is given on $V$ by a twice continuously differentiable $U$ with $-\operatorname{lap} U = f_0$, and the weak gradient of $u$ is given on $V$ by $\operatorname{grad} U$.
3. (One variable) If $n = 1$, continuity of $f_0$ is enough for (ㄱ).
4. (Where the right-hand side is zero) If $f_0 = 0$, then (ㄱ) holds for every $n$, and $U$ is a smooth harmonic function on $V$.
:::

## 직관

막의 한 부분만 들여다본다고 합시다. 그 부분에서 누르는 힘이 매끄러우면 막의 모양도 그 부분에서는 매끄럽습니다. 다른 곳에서 힘이 갑자기 바뀌거나 테두리가 거칠어도 여기에는 상관이 없습니다. 멀리서 오는 영향은 조화함수의 모습으로만 전해지고, 조화함수는 늘 매끄럽기 때문입니다.

증명도 이 말을 그대로 따라갑니다. 들여다보는 곳에서 방정식의 보통의 해 $w$를 하나 만듭니다. $u$와 $w$의 차이는 오른쪽이 $0$인 방정식을 약한 꼴로 만족하므로 [[weyl-lemma|바일의 보조정리]]에 의해 조화함수가 줍니다. 그러므로 $u$는 보통의 해와 조화함수의 합입니다.

경계에서의 조건은 한 번도 쓰지 않습니다. 대신 이 정리는 $V$의 경계 가까이에서 $U$가 어떤지를 말하지 않습니다.

## 증명

:::idea
작은 공에서 $u$에서 $w$를 빼고 바일의 보조정리를 씁니다. 공마다 얻은 함수는 겹치는 곳에서 같은 원소를 주는 연속함수이므로 이어 붙습니다. $w$는 평면에서는 [[logarithmic-potential|로그 퍼텐셜]]로, 한 변수에서는 두 번 적분해 만듭니다.
:::

:::hint
로그 퍼텐셜은 평면 전체에서 정의되고 유계 집합 밖에서 $0$인 함수에 쓸 수 있습니다. $f_0$을 그런 함수로 바꾸되 $p$의 둘레에서는 그대로 두려면 어떻게 하면 될까요?
:::

:::proof
**1의 증명.** 유일성: $J_VU = J_VU_1$인 두 연속함수는 열린집합의 𝐋² 공간의 (2)의 (iii)에 의해 같다.

*작은 공에서.* $p \in V$라 하고 가정의 $W$와 $w$를 잡자. 닫힌 공 $C(p, r)$가 $W$에 포함되는 양수 $r$를 잡고 $B = B(p, r)$라 하자. $w$와 $\partial_jw$는 콤팩트 집합 $C(p, r)$에서 유계이고 $B$는 유계이므로 $B$로 제한하면 $\mathcal{R}^2(B)$의 원소이다. [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (1)의 (i)에 의해 $J_Bw \in \mathbf{H}^1(B)$이고, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (2)에 의해 $J_Bw$는 $B$에서 $-\operatorname{lap} w = J_Bf_0$을 약한 꼴로 만족한다. 디리클레 문제의 약한 해의 (5)의 (i)에 의해 $\operatorname{res}_Bu$도 $B$에서 오른쪽이 $\operatorname{res}_Bf = J_Bf_0$인 같은 방정식을 약한 꼴로 만족한다. 그러므로 $z = \operatorname{res}_Bu - J_Bw$는 모든 $\varphi \in C_c^\infty(B)$에서
$$
\sum_{j=1}^{n} \langle \mathsf{D}_jz, J_B(\partial_j\varphi) \rangle = 0
$$
을 만족한다. 바일의 보조정리의 (5)와 (3)의 (i)에 의해 $B$ 위의 매끄러운 조화함수 $h \in \mathcal{R}^2(B)$가 있어 $z = J_Bh$이다. $U_B = w|_B + h$로 두면 $U_B$는 두 번 연속미분가능하고
$$
\begin{gathered}
\operatorname{res}_Bu = J_BU_B, \\
-\operatorname{lap} U_B = f_0|_B
\end{gathered}
$$
이다.

*이어 붙이기.* 이런 두 공 $B$, $B'$에서 $U_B$와 $U_{B'}$은 $B \cap B'$에서 같은 원소 $\operatorname{res}_{B \cap B'}u$를 주는 연속함수이므로 거기서 같다. 따라서 이런 모든 $B$에서 $U_B$와 같은 함수 $U : V \to \mathbb{R}$가 정해지고, $U$는 두 번 연속미분가능하며 $-\operatorname{lap} U = f_0$이다.

$K \subseteq V$가 콤팩트이면 $K \subseteq O$이고 $\overline{O}$가 $V$에 포함되는 콤팩트 집합인 열린집합 $O$가 있다($K$를 덮는 유한 개의 작은 공의 합집합). $U$는 $O$에서 유계이므로 $U|_O \in \mathcal{R}^2(O)$이고, 위의 공 $B$마다 $\operatorname{res}_Ou$와 $J_O(U|_O)$는 $O \cap B$로 제한하면 같다. 𝐋² 에서의 제한과 영 연장의 (4)에 의해 $\operatorname{res}_Ou = J_O(U|_O)$이다. $K$가 조르당 가측이면 $\int_KU^2 \le \lVert \operatorname{res}_Ou \rVert^2 \le \lVert u \rVert^2$이므로, [[integral-on-an-open-set|열린집합 위의 적분]]의 정의에 의해 $\int_VU^2 \le \lVert u \rVert^2$이고 $U \in \mathcal{R}^2(V)$이다. 다시 같은 항목의 (4)를 공 $B$들에 쓰면 $\operatorname{res}_Vu = J_VU$이다. 약한 도함수의 (5)의 (i)에 의해 $\mathsf{D}_j(J_VU) = \operatorname{res}_V(\mathsf{D}_ju)$가 있으므로, 이미 아는 함수의 약한 도함수의 (1)의 (ii)에 의해 $\partial_jU \in \mathcal{R}^2(V)$이고 $\operatorname{res}_V(\mathsf{D}_ju) = J_V(\partial_jU)$이다.

*$U - w$.* $W$에서 $\operatorname{lap}(U - w) = -f_0 + f_0 = 0$이므로 $U - w$는 조화함수이다. 바일의 보조정리의 (4)에 의해 매끄러우므로 $w$가 매끄러우면 $U = w + (U - w)$도 $W$에서 매끄럽다.

**2의 증명.** $p \in V$라 하고 $C(p, 2r) \subseteq V$인 양수 $r$를 잡는다. $\chi$를 $C(p, r)$와 $B(p, 2r)$의 [[smooth-bump-functions|범프 함수]]라 하자. $V$에서 $\chi f_0$, $C(p, 2r)$ 밖에서 $0$인 함수 $f_1 : \mathbb{R}^2 \to \mathbb{R}$는 겹치는 곳에서 두 값이 모두 $0$이므로 정해지고, 두 번 연속미분가능하며 유계 집합 밖에서 $0$이다. $w$를 $f_1$의 로그 퍼텐셜에 $-1$을 곱한 함수라 하면 로그 퍼텐셜의 (2)에 의해 $w$는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $-\operatorname{lap} w = f_1$이다. $W = B(p, r)$에서 $f_1 = f_0$이므로 (1)의 가정이 성립한다. 뒤의 말은 (ㄱ)을 $V$가 원판일 때 적은 것이다.

**3의 증명.** $p \in V$이면 $p \in W \subseteq V$인 유계 열린구간 $W$가 있다. $t \in W$에서
$$
w(t) = -\int_p^t\Bigl(\int_p^s f_0(\tau)\,d\tau\Bigr)ds
$$
로 두면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (4)에 의해 $w$는 두 번 연속미분가능하고 $-w'' = f_0$이다. (1)을 쓴다.

**4의 증명.** $W = V$와 $w = 0$으로 (1)을 쓴다.
:::

## 예시와 반례

:::example[가운데 원판만 누른 막]
$n = 2$, $\Omega = B(0, 1)$이고 $f$는 $\lVert x \rVert < \frac12$에서 $1$, $\frac12 < \lVert x \rVert < 1$에서 $0$인 함수가 주는 원소라 합니다.
$$
\begin{aligned}
&(\lVert x \rVert \le \tfrac12) \\
&\quad u_0(x) = \tfrac{1}{16} + \tfrac18\ln 2 - \tfrac14\lVert x \rVert^2, \\
&(\tfrac12 < \lVert x \rVert < 1) \\
&\quad u_0(x) = -\tfrac18\ln\lVert x \rVert
\end{aligned}
$$
로 둡니다. 두 식은 원 $\lVert x \rVert = \frac12$에서 값이 $\frac18\ln 2$로 같고 지름 방향의 미분계수도 $-\frac14$로 같습니다. 그래서 [[transmission-conditions|두 물질이 맞닿은 면의 조건]]의 (1)을 $k = 1$로 쓰면 $J_\Omega u_0$은 $-\operatorname{lap} u = f$를 약한 꼴로 만족합니다. 원을 뺀 두 부분에서는 정리의 말대로 매끄럽습니다. 지름 방향으로 두 번 미분한 값은 안쪽에서 $-\frac12$이고 바깥쪽에서 원에 다가가면 $\frac12$에 가까워지므로, 원 위의 점의 둘레에서는 두 번 연속미분가능한 함수가 아닙니다.
:::

:::counterexample[평면에서는 오른쪽이 연속인 것만으로 모자란다]
$n = 2$, $\Omega = B(0, \frac12)$이고 $x \ne 0$에서
$$
U(x) = (x_1^2 - x_2^2)\Bigl(\ln\frac{1}{\lVert x \rVert}\Bigr)^{1/2}
$$
이며 $U(0) = 0$이라 합니다. $s = \ln(1/\lVert x \rVert)$로 쓰면 $x \ne 0$에서
$$
\begin{aligned}
&-\operatorname{lap} U(x) \\
&\ = \frac{x_1^2 - x_2^2}{\lVert x \rVert^2}\Bigl(2s^{-1/2} + \tfrac14s^{-3/2}\Bigr)
\end{aligned}
$$
이고, 오른쪽은 $x \to 0$일 때 $0$으로 가므로 $0$에서 $0$으로 두면 $\Omega$의 연속함수 $f_0$이 됩니다. $U$와 그 편도함수는 $\Omega - \{0\}$에서 유계이므로 $J_\Omega U \in \mathbf{H}^1(\Omega)$입니다. $J_\Omega U$는 $\Omega - \{0\}$에서 방정식을 약한 꼴로 만족하고, [[logarithmic-cutoffs-at-a-point|한 점을 지우는 잘라내기]]의 (2)에 의해 점 하나는 시험 원소에서 보이지 않으므로 $\Omega$에서도 $-\operatorname{lap} u = J_\Omega f_0$을 약한 꼴로 만족합니다. 그러나 $\partial_1\partial_1U(t, 0)$은 $t \to 0$일 때 끝없이 커지므로 $U$는 $0$의 둘레에서 두 번 연속미분가능하지 않습니다. 같은 원소를 주는 연속함수는 $U$뿐이므로 (ㄱ)은 성립하지 않습니다.
:::

## 확인 질문

:::check[Ω 가 연결이 아니거나 V 가 연결이 아니면 정리가 달라지는가?]
달라지지 않습니다. 증명은 점마다 작은 공에서 하고 겹치는 곳에서만 비교합니다. $V$가 두 조각이면 $U$는 조각마다 따로 정해진 함수를 합친 것입니다.
:::

:::check[f = 0 이고 u 가 Ω 의 경계에서 0 이면 무엇을 알 수 있는가?]
(4)에 의해 $u$는 $\Omega$ 위의 조화함수가 줍니다. $\Omega$가 유계이면 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 (2)에서 약한 해가 하나뿐이므로 $u = 0$이고, 그 조화함수는 $0$입니다. 경계에서의 조건이 없으면 $u$는 $\mathcal{R}^2(\Omega)$에 들고 편도함수도 거기에 드는 어떤 조화함수가 주는 원소도 될 수 있습니다.
:::
