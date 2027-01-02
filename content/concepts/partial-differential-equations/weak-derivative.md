---
title: 약한 도함수
title_en: Weak Derivative
aliases: [약도함수, 약한 편도함수, 약한 기울기, 𝐋² 원소의 도함수, weak partial derivative, weak gradient]
kind: definition
field: partial-differential-equations
msc: ["46E35", "35D30"]
level: undergrad
summary: 𝐋² 의 원소의 약한 도함수를 부분적분의 식으로 정한다. 약한 도함수는 있으면 하나뿐이고 매끄러운 시험함수만으로 확인할 수 있다는 것을 보인다. 존재를 부등식 하나로 판정하는 방법과, 극한과 제한과 미분의 순서에 관한 성질도 증명한다.
requires: [square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, restriction-and-zero-extension-in-l2, mollification-in-l2, riesz-representation-in-hilbert-space, smooth-bump-functions, rules-for-k-times-continuously-differentiable-maps, symmetry-of-mixed-partial-derivatives, partial-derivative, integration-by-parts, hilbert-space]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "The W^{k,p} spaces 절, 정의 sob_1st_wkp, sobolev.tex:14–26, 그리고 Dense Subsets 절, 명제 sobVsubsetU, sobolev.tex:1173–1182"
    checked: original
    note: "출처는 분포의 뜻의 도함수로 소볼레프 공간을 정한다. 이 항목은 𝐋² 의 원소만 다루고, 분포를 쓰지 않고 시험함수와의 내적으로 도함수를 정한다. 명제 sobVsubsetU 는 W^{k,p} 의 원소를 작은 열린집합으로 제한해도 W^{k,p} 에 든다는 것으로 (5)의 (i)에 해당한다."
  - ref: clason-finite-element-methods
    loc: "2.1 Function spaces, 식 (2.1) (p.14)"
    checked: original
    note: "식 (2.1) 이 이 정의의 식이다. 출처는 시험함수로 매끄러운 것을 쓰고, 함수는 콤팩트 집합마다 적분가능한 것이다. 이 항목은 연속미분가능한 시험함수를 쓰고, (2)에서 매끄러운 시험함수만으로 충분하다는 것을 보인다. 출처는 |x| 의 약한 도함수와, 그 도함수에 다시 약한 도함수가 없다는 예를 증명 없이 든다. 예시와 반례에서 이것을 이 강의의 정의로 계산했다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega$는 $\mathbb{R}^n$의 열린집합이다. $C_c^1(\Omega)$의 원소를 시험함수라 하고, $C_c^\infty(\Omega)$의 원소를 매끄러운 시험함수라 한다. 이것과 $\mathcal{R}^2(\Omega)$는 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 것이고, $\mathbf{L}^2(\Omega)$와 $J_\Omega f$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\operatorname{res}_V$는 [[restriction-and-zero-extension-in-l2|𝐋² 에서의 제한과 영 연장]]의 것이다. $\partial_j$는 보통의 [[partial-derivative|편도함수]]이고 $j \in \{1, \dots, n\}$이다.

**약한 도함수.** $u, w \in \mathbf{L}^2(\Omega)$라 하자. 모든 시험함수 $\varphi \in C_c^1(\Omega)$에서
$$
\langle u, J_\Omega(\partial_j\varphi) \rangle = -\langle w, J_\Omega\varphi \rangle
$$
일 때 $w$를 $u$의 $j$번째 **약한 도함수**(weak derivative)라 한다. (1)에 의해 이런 $w$는 많아야 하나이므로, 있으면 $\mathsf{D}_j u$로 쓰고 "$\mathsf{D}_j u$가 있다"고 한다. 모든 $j$에서 $\mathsf{D}_j u$가 있으면
$$
\mathsf{D}u = (\mathsf{D}_1 u, \dots, \mathsf{D}_n u) \in \mathbf{L}^2(\Omega)^n
$$
을 $u$의 **약한 기울기**(weak gradient)라 한다.

다음이 성립한다. $u, v \in \mathbf{L}^2(\Omega)$이다.

1. (유일성) $u$의 $j$번째 약한 도함수는 많아야 하나이다.
2. (매끄러운 시험함수로 충분하다) $w \in \mathbf{L}^2(\Omega)$가 모든 $\varphi \in C_c^\infty(\Omega)$에서 위의 식을 만족하면 $w = \mathsf{D}_j u$이다.
3. (부등식으로 하는 판정) $\mathsf{D}_j u$가 있는 것은 정확히 실수 $C \ge 0$이 있어 모든 $\varphi \in C_c^\infty(\Omega)$에서
   $$
   |\langle u, J_\Omega(\partial_j\varphi) \rangle| \le C\lVert \varphi \rVert_\Omega
   $$
   일 때이다. 이때 $\lVert \mathsf{D}_j u \rVert$는 이런 $C$ 가운데 가장 작은 수이다.
4. (선형성과 극한)
   - (i) $\mathsf{D}_j u$와 $\mathsf{D}_j v$가 있고 $\alpha$가 실수이면 $\mathsf{D}_j(\alpha u + v) = \alpha\mathsf{D}_j u + \mathsf{D}_j v$이다.
   - (ii) $(u_m)$이 $u$로 수렴하고 모든 $m$에서 $\mathsf{D}_j u_m$이 있으며 $(\mathsf{D}_j u_m)$이 $w$로 수렴하면 $w = \mathsf{D}_j u$이다.
   - (iii) $(u_m)$이 $u$로 수렴하고 모든 $m$에서 $\mathsf{D}_j u_m$이 있으며 $\lVert \mathsf{D}_j u_m \rVert \le C$이면 $\mathsf{D}_j u$가 있고 $\lVert \mathsf{D}_j u \rVert \le C$이다.
5. (국소성)
   - (i) $V \subseteq \Omega$가 열린집합이고 $\mathsf{D}_j u$가 있으면 $\mathsf{D}_j(\operatorname{res}_V u) = \operatorname{res}_V(\mathsf{D}_j u)$이다. 특히 $\operatorname{res}_V u = 0$이면 $\operatorname{res}_V(\mathsf{D}_j u) = 0$이다.
   - (ii) $(V_i)_{i \in I}$가 $\Omega$의 열린 부분집합의 족이고 합집합이 $\Omega$라 하자. $w \in \mathbf{L}^2(\Omega)$가 모든 $i \in I$에서 $\operatorname{res}_{V_i} w = \mathsf{D}_j(\operatorname{res}_{V_i} u)$이면 $w = \mathsf{D}_j u$이다.
6. (미분의 순서) $i, j \in \{1, \dots, n\}$이고 $\mathsf{D}_i u$, $\mathsf{D}_j u$, $\mathsf{D}_i(\mathsf{D}_j u)$가 있으면 $\mathsf{D}_j(\mathsf{D}_i u)$도 있고 $\mathsf{D}_j(\mathsf{D}_i u) = \mathsf{D}_i(\mathsf{D}_j u)$이다.
:::

:::english
Let $\Omega$ be an open subset of $\mathbb{R}^n$. Elements of $C_c^1(\Omega)$ are called test functions and elements of $C_c^\infty(\Omega)$ smooth test functions. These and $\mathcal{R}^2(\Omega)$ are as in the entry on square-integrable functions on an open set, $\mathbf{L}^2(\Omega)$ and $J_\Omega f$ as in the entry on the space $\mathbf{L}^2$ of an open set, and $\operatorname{res}_V$ as in the entry on restriction and extension by zero. Ordinary partial derivatives are written $\partial_j$, and $j \in \{1, \dots, n\}$.

**Weak derivative.** Let $u, w \in \mathbf{L}^2(\Omega)$. If
$$
\langle u, J_\Omega(\partial_j\varphi) \rangle = -\langle w, J_\Omega\varphi \rangle
$$
for all test functions $\varphi \in C_c^1(\Omega)$, we call $w$ the $j$-th **weak derivative** of $u$. By (1) there is at most one such $w$, so if it exists we write it $\mathsf{D}_j u$ and say that $\mathsf{D}_j u$ exists. If $\mathsf{D}_j u$ exists for all $j$, we call
$$
\mathsf{D}u = (\mathsf{D}_1 u, \dots, \mathsf{D}_n u) \in \mathbf{L}^2(\Omega)^n
$$
the **weak gradient** of $u$.

The following hold for $u, v \in \mathbf{L}^2(\Omega)$.

1. (Uniqueness) The element $u$ has at most one $j$-th weak derivative.
2. (Smooth test functions suffice) If $w \in \mathbf{L}^2(\Omega)$ satisfies the equation above for all $\varphi \in C_c^\infty(\Omega)$, then $w = \mathsf{D}_j u$.
3. (Criterion by an inequality) The weak derivative $\mathsf{D}_j u$ exists exactly when there is a real number $C \ge 0$ with
   $$
   |\langle u, J_\Omega(\partial_j\varphi) \rangle| \le C\lVert \varphi \rVert_\Omega
   $$
   for all $\varphi \in C_c^\infty(\Omega)$. In that case $\lVert \mathsf{D}_j u \rVert$ is the smallest such $C$.
4. (Linearity and limits)
   - (i) If $\mathsf{D}_j u$ and $\mathsf{D}_j v$ exist and $\alpha$ is a real number, then $\mathsf{D}_j(\alpha u + v) = \alpha\mathsf{D}_j u + \mathsf{D}_j v$.
   - (ii) If $(u_m)$ converges to $u$, $\mathsf{D}_j u_m$ exists for all $m$, and $(\mathsf{D}_j u_m)$ converges to $w$, then $w = \mathsf{D}_j u$.
   - (iii) If $(u_m)$ converges to $u$, and for all $m$ the weak derivative $\mathsf{D}_j u_m$ exists with $\lVert \mathsf{D}_j u_m \rVert \le C$, then $\mathsf{D}_j u$ exists and $\lVert \mathsf{D}_j u \rVert \le C$.
5. (Locality)
   - (i) If $V \subseteq \Omega$ is open and $\mathsf{D}_j u$ exists, then $\mathsf{D}_j(\operatorname{res}_V u) = \operatorname{res}_V(\mathsf{D}_j u)$. In particular, if $\operatorname{res}_V u = 0$, then $\operatorname{res}_V(\mathsf{D}_j u) = 0$.
   - (ii) Let $(V_i)_{i \in I}$ be a family of open subsets of $\Omega$ with union $\Omega$. If $w \in \mathbf{L}^2(\Omega)$ satisfies $\operatorname{res}_{V_i} w = \mathsf{D}_j(\operatorname{res}_{V_i} u)$ for all $i \in I$, then $w = \mathsf{D}_j u$.
6. (Order of differentiation) If $i, j \in \{1, \dots, n\}$ and $\mathsf{D}_i u$, $\mathsf{D}_j u$, $\mathsf{D}_i(\mathsf{D}_j u)$ exist, then $\mathsf{D}_j(\mathsf{D}_i u)$ exists and $\mathsf{D}_j(\mathsf{D}_i u) = \mathsf{D}_i(\mathsf{D}_j u)$.
:::

## 직관

함수 $f$가 연속미분가능하고 $\varphi$가 경계 가까이에서 $0$이면 부분적분에서 경계항이 사라져 $\int f\,\partial_j\varphi = -\int \partial_jf\,\varphi$입니다. 왼쪽에는 $f$의 미분이 없습니다. 그래서 $f$를 미분할 수 없어도 왼쪽은 계산할 수 있습니다. 이 식을 만족하는 $w$가 있으면 그것을 도함수라고 부르자는 것이 약한 도함수의 생각입니다.

점에서의 기울기 대신, 모든 시험함수로 재었을 때 도함수처럼 행동하는 원소를 찾는 것입니다. 꺾인 곳이 있는 함수는 이 뜻으로 미분됩니다. 뛰는 곳이 있는 함수는 그렇지 않습니다. 뛰는 곳에 몰린 좁은 시험함수는 크기가 거의 없는데도 왼쪽의 값이 줄지 않기 때문입니다. (3)의 부등식이 이 차이를 가려냅니다.

여기서 "약한"은 조건을 시험함수로만 묻는다는 뜻이고, 약한 수렴과는 다른 말입니다.

## 증명

:::idea
시험함수가 주는 원소가 조밀하므로 내적의 값이 $w$를 정한다. 존재의 판정은 리스 표현 정리이고, 국소성은 시험함수를 단위분할로 나누어 얻는다.
:::

:::hint
(3)에서 $\varphi$를 $-\langle u, J_\Omega(\partial_j\varphi) \rangle$로 보내는 함수는 $\mathbf{L}^2(\Omega)$의 조밀한 부분공간 위의 유계 범함수가 된다.
:::

:::proof
**(1).** $w$와 $w'$이 모두 조건을 만족하면 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle w - w', J_\Omega\varphi \rangle = 0$이다. [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 (5)에 의해 $w = w'$이다.

**(2).** $\varphi \in C_c^1(\Omega)$라 하자. 매끄럽게 하기의 (4)의 (iii)에 의해, $\varepsilon \to 0$일 때 $\varphi^{[\varepsilon]} \in C_c^\infty(\Omega)$와 $\partial_j(\varphi^{[\varepsilon]})$은 한 콤팩트 집합 밖에서 $0$이면서 각각 $\varphi$와 $\partial_j\varphi$로 고르게 수렴한다. 콤팩트 집합은 닫힌 상자에 포함되므로 $J_\Omega(\varphi^{[\varepsilon]})$과 $J_\Omega(\partial_j(\varphi^{[\varepsilon]}))$은 $\mathbf{L}^2(\Omega)$에서 $J_\Omega\varphi$와 $J_\Omega(\partial_j\varphi)$로 수렴한다. $\varphi^{[\varepsilon]}$에서의 식에서 극한을 취하면 $\varphi$에서의 식이 된다.

**(3).** $\mathsf{D}_j u$가 있으면 코시–슈바르츠 부등식에 의해 $C = \lVert \mathsf{D}_j u \rVert$가 조건을 만족한다. 거꾸로 $C$가 조건을 만족한다고 하자. $M = \{J_\Omega\varphi : \varphi \in C_c^\infty(\Omega)\}$는 조밀한 부분공간이고, $J_\Omega$는 $C_c(\Omega)$에서 단사이므로 $F(J_\Omega\varphi) = -\langle u, J_\Omega(\partial_j\varphi) \rangle$은 노름이 $C$ 이하인 $M$ 위의 유계 범함수이다. [[riesz-representation-in-hilbert-space|힐베르트 공간의 리스 표현 정리]]의 (4)와 (2)에 의해 $F$는 노름을 지키며 늘어나고, 늘어난 범함수를 나타내는 $w$는 $\lVert w \rVert \le C$이고 모든 $\varphi \in C_c^\infty(\Omega)$에서 $\langle w, J_\Omega\varphi \rangle = -\langle u, J_\Omega(\partial_j\varphi) \rangle$이다. (2)에 의해 $w = \mathsf{D}_j u$이다. 조건을 만족하는 모든 $C$가 $\lVert \mathsf{D}_j u \rVert$ 이상이므로 이 값이 가장 작다.

**(4).** (i)은 내적의 선형성이다. (ii) $u_m$에서의 식에서 $m$을 키우면 내적의 연속성에 의해 $u$와 $w$의 식이 된다. (iii) $\varphi \in C_c^\infty(\Omega)$이면 $|\langle u_m, J_\Omega(\partial_j\varphi) \rangle| \le C\lVert \varphi \rVert_\Omega$이고, 극한을 취해 (3)을 쓴다.

**(5).** (i) $\varphi \in C_c^1(V)$를 $0$으로 늘인 함수를 $\widetilde{\varphi}$라 하자. 제곱적분가능한 함수의 (5)에 의해 $\widetilde{\varphi} \in C_c^1(\Omega)$이고 $\partial_j\widetilde{\varphi}$는 $\partial_j\varphi$를 $0$으로 늘인 함수이다. 제한과 영 연장의 (2)에 의해
$$
\begin{aligned}
&\langle \operatorname{res}_V u, J_V(\partial_j\varphi) \rangle = \langle u, J_\Omega(\partial_j\widetilde{\varphi}) \rangle \\
&\quad = -\langle \mathsf{D}_j u, J_\Omega\widetilde{\varphi} \rangle \\
&\quad = -\langle \operatorname{res}_V(\mathsf{D}_j u), J_V\varphi \rangle
\end{aligned}
$$
이다.

(ii) $\varphi \in C_c^1(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. $K = \emptyset$이면 $\varphi = 0$이다. 아니면 $K$는 유한 개의 $V_{i_1}, \dots, V_{i_q}$로 덮인다. [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (4)의 $\chi_1, \dots, \chi_q$를 잡고 $\varphi_k = \chi_k\varphi$로 두면 $\varphi_k$는 $V_{i_k}$에 포함되는 콤팩트 집합 밖에서 $0$인 연속미분가능한 함수이고, $\Omega$에서 $\varphi = \sum_k \varphi_k$이다. $\varphi_k$마다 (i)의 계산을 거꾸로 읽으면 $\langle u, J_\Omega(\partial_j\varphi_k) \rangle = -\langle w, J_\Omega\varphi_k \rangle$이고, 더하면 $\varphi$에서의 식이다.

**(6).** $\varphi \in C_c^\infty(\Omega)$이면 $\partial_i\varphi$와 $\partial_j\varphi$도 매끄러운 시험함수이고, [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 $\partial_i\partial_j\varphi = \partial_j\partial_i\varphi$이다. 따라서
$$
\begin{aligned}
&\langle \mathsf{D}_i u, J_\Omega(\partial_j\varphi) \rangle = -\langle u, J_\Omega(\partial_i\partial_j\varphi) \rangle \\
&\quad = -\langle u, J_\Omega(\partial_j\partial_i\varphi) \rangle = \langle \mathsf{D}_j u, J_\Omega(\partial_i\varphi) \rangle \\
&\quad = -\langle \mathsf{D}_i(\mathsf{D}_j u), J_\Omega\varphi \rangle
\end{aligned}
$$
이고 (2)에 의해 $\mathsf{D}_j(\mathsf{D}_i u) = \mathsf{D}_i(\mathsf{D}_j u)$이다.
:::

## 예시와 반례

:::example[절댓값]
$\Omega = (-1, 1)$이고 $f(x) = |x|$라 합시다. $\varphi \in C_c^1(\Omega)$이면 $(-1, 0)$과 $(0, 1)$에서 따로 부분적분하여
$$
\begin{aligned}
&\int_{-1}^{1} |x|\varphi'(x)\,dx \\
&\quad = \int_{-1}^{0} \varphi(x)\,dx - \int_0^1 \varphi(x)\,dx
\end{aligned}
$$
를 얻습니다. $0$에서의 경계항은 $|0| = 0$이므로 없습니다. 따라서 $\mathsf{D}_1(J_\Omega f) = J_\Omega s$이고, $s$는 $x < 0$에서 $-1$, $x > 0$에서 $1$인 함수입니다. $s(0)$의 값은 무엇이어도 같은 원소를 줍니다.
:::

:::counterexample[뛰는 함수]
앞 예의 $s$가 주는 원소에는 약한 도함수가 없습니다. $\varphi \in C_c^1(-1, 1)$이면 $\int_{-1}^{1} s\varphi' = -2\varphi(0)$입니다. 연속미분가능한 $\varphi$ 가운데 $\varphi(0) = 1$, $0 \le \varphi \le 1$이고 $[-\delta, \delta]$ 밖에서 $0$인 것에서는 $\lVert \varphi \rVert_\Omega^2 \le 2\delta$이므로, $2 \le C\sqrt{2\delta}$가 모든 작은 $\delta$에서 성립하는 $C$는 없습니다. (3)의 조건이 깨집니다.
:::

:::example[열린집합에 따라 달라진다]
$\Omega_1 = (0, 1) \cup (1, 2)$에서 $(0, 1)$의 지시함수가 주는 원소의 약한 도함수는 $0$입니다. 시험함수가 $1$의 둘레에서 $0$이므로 뛰는 곳이 보이지 않습니다. 같은 식의 함수를 $(0, 2)$에서 보면 앞의 반례와 같은 까닭으로 약한 도함수가 없습니다. 점 하나를 빼도 $\mathbf{L}^2$ 공간은 같지만, 일차원에서는 약한 도함수가 있는지가 달라집니다.
:::

## 확인 질문

:::check[$\mathbb{R}^2$의 열린집합에서 $\mathsf{D}_1 u$가 있으면 $\mathsf{D}_2 u$도 있는가?]
아닙니다. $\Omega = (0, 1) \times (-1, 1)$에서 $f(x)$가 $x_2 < 0$이면 $-1$, $x_2 > 0$이면 $1$이라 합시다. $x_1$ 방향으로는 상수이므로 $\mathsf{D}_1(J_\Omega f) = 0$입니다. $x_2$ 방향으로는 뛰는 곳이 있어 $\mathsf{D}_2(J_\Omega f)$가 없습니다.
:::

:::check[$\mathsf{D}_j u = 0$이 모든 $j$에서 성립하면 $u$는 언제나 상수함수가 주는 원소인가?]
아닙니다. $\Omega$가 연결이 아니면 조각마다 다른 상수일 수 있습니다. 위의 $(0, 1) \cup (1, 2)$의 예가 그렇습니다.
:::
