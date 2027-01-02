---
title: 두 물질이 맞닿은 면의 조건
title_en: Transmission Conditions at an Interface
aliases: [접촉면 조건, 전달 조건, 계수가 뛰는 방정식, transmission conditions, interface conditions, transmission problem]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35R05"]
level: undergrad
summary: "계수가 원이나 평면을 사이에 두고 뛰는 방정식의 약한 꼴은, 양쪽에서 매끄러운 연속함수에서는 각 조각의 방정식과 맞닿은 면에서 계수를 곱한 법선 도함수가 같다는 조건을 합친 것과 같다. 이 조건은 따로 요구하지 않아도 약한 꼴에서 나온다."
requires: [weak-solution-of-the-dirichlet-problem, classical-and-weak-solutions, divergence-theorem-on-familiar-regions, vector-fields-and-forms, square-integrable-functions-on-an-open-set, l2-space-of-an-open-set, integral-on-an-open-set, multiplication-operators-on-l2-of-an-open-set, sobolev-space-h1, weak-derivatives-of-classical-functions, weak-derivative, smooth-bump-functions, set-of-content-zero, open-ball, fubini-theorem-on-a-box, restriction-and-zero-extension-in-l2, vanishing-boundary-values-criterion, harmonic-function-in-rn]
proof: full
sources:
  - ref: laurain-sturm-distributed-shape-derivative
    loc: "5절, 식 (5.1), (5.2) (p.15)와 (5.3)–(5.9) (p.16)"
    checked: original
    note: "출처는 계수가 두 영역에서 서로 다른 방정식의 약한 꼴이, 영역과 자료가 매끄러울 때 각 조각의 방정식과 맞닿은 면의 조건 (5.9)와 같다고 그린의 공식을 들어 적고, 자세한 계산은 적지 않는다. 이 항목은 맞닿은 면이 원이거나 평면의 조각인 경우에 계산을 모두 적는다."
  - ref: ammari-kang-voltage-potential-expansions
    loc: "3절, 분극 텐서의 정의에 쓰는 문제 (p.11)"
    checked: original
    note: "출처는 평면이나 공간 전체에서 전도율이 k 인 물체가 만드는 함수를 맞닿은 면의 조건으로 정한다. 물체가 원판일 때 그 함수에 k − 1 을 곱하고 첫째 좌표를 더한 것이 이 항목의 (3)의 함수에 해당한다. 출처는 일반의 물체에서 층 퍼텐셜로 일한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
"방정식을 약한 꼴로 만족한다"는 [[weak-solution-of-the-dirichlet-problem|디리클레 문제의 약한 해]]의 것이다. 이 항목의 계수는 양수만 값으로 갖는 함수 $\gamma$이고, 방정식은 $A$가 단위행렬의 $\gamma$배이고 $c_0 = 0$, $F = 0$인 $-\operatorname{div}(\gamma\operatorname{grad} u) = f$이다. $\mathcal{R}^2$은 [[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]], $J_\Omega$는 [[l2-space-of-an-open-set|열린집합의 𝐋² 공간]], $\mathbf{H}^1(\Omega)$는 [[sobolev-space-h1|소볼레프 공간 𝐇¹(Ω)]], $\operatorname{grad}$와 $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]], $B(p, r)$와 $C(p, r)$는 [[open-ball|열린 공과 닫힌 공]]의 것이다. $N$이 $\Omega$에서 뺄 수 있는 집합이면 $\mathcal{R}^2(\Omega - N)$의 원소 $h$가 주는 $\mathbf{L}^2(\Omega)$의 원소도 $J_\Omega h$로 쓴다.

1. (원을 사이에 둔 두 물질) $\Omega \subseteq \mathbb{R}^2$가 열린집합이고 $C(p, r) \subseteq \Omega$, $r > 0$, $k > 0$이라 하자. $S = \{x : \lVert x - p \rVert = r\}$, $\Omega_{\mathrm{e}} = \Omega - C(p, r)$로 쓰고, $\gamma$는 $C(p, r)$에서 $k$, $\Omega_{\mathrm{e}}$에서 $1$이라 하자. $u_{\mathrm{i}}$는 $C(p, r)$를 포함하는 열린집합에서, $u_{\mathrm{e}}$는 $\Omega - B(p, r)$를 포함하는 열린집합에서 두 번 연속미분가능한 함수이고, $S$의 모든 점에서 $u_{\mathrm{i}} = u_{\mathrm{e}}$이며, $u_{\mathrm{e}}$와 $\partial_1u_{\mathrm{e}}$, $\partial_2u_{\mathrm{e}}$를 $\Omega_{\mathrm{e}}$로 제한한 것이 $\mathcal{R}^2(\Omega_{\mathrm{e}})$의 원소라 하자. $u : \Omega \to \mathbb{R}$를 $C(p, r)$에서 $u_{\mathrm{i}}$, $\Omega_{\mathrm{e}}$에서 $u_{\mathrm{e}}$로 정한다. 그러면 $J_\Omega u \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$이다. $f_0 \in \mathcal{R}^2(\Omega - S)$가 연속일 때, $J_\Omega u$가 $\Omega$에서 $-\operatorname{div}(\gamma\operatorname{grad} u) = J_\Omega f_0$을 약한 꼴로 만족하는 것은 정확히 다음 셋이 모두 성립할 때이다.
   - (가) $B(p, r)$의 모든 점에서 $-k\operatorname{lap} u_{\mathrm{i}} = f_0$이다.
   - (나) $\Omega_{\mathrm{e}}$의 모든 점에서 $-\operatorname{lap} u_{\mathrm{e}} = f_0$이다.
   - (다) $S$의 모든 점 $x$에서 $\nu = r^{-1}(x - p)$로 쓰면 $k\langle \operatorname{grad} u_{\mathrm{i}}(x), \nu \rangle = \langle \operatorname{grad} u_{\mathrm{e}}(x), \nu \rangle$이다.
2. (평면을 사이에 둔 두 물질) $n$은 자연수이고, $\Omega$는 모든 $j$에서 $a_j < x_j < b_j$인 점 $x \in \mathbb{R}^n$ 전체의 집합이며($a_j < b_j$) $a_1 < s < b_1$이라 하자. $\Omega_1$은 $x_1 < s$인 $\Omega$의 점 전체, $\Omega_2$는 $x_1 > s$인 $\Omega$의 점 전체, $S$는 $x_1 = s$인 $\Omega$의 점 전체의 집합이다. $k_1$, $k_2$는 양수이고 $\gamma$는 $\Omega_1 \cup S$에서 $k_1$, $\Omega_2$에서 $k_2$이다. $i = 1, 2$에서 $u_i$는 $\Omega_i \cup S$를 포함하는 열린집합에서 두 번 연속미분가능하고 $u_i$와 모든 $\partial_ju_i$의 $\Omega_i$로의 제한은 $\mathcal{R}^2(\Omega_i)$의 원소이며, $S$의 모든 점에서 $u_1 = u_2$라 하자. $\Omega_1 \cup S$에서 $u_1$, $\Omega_2$에서 $u_2$인 함수를 $u$라 하면 $J_\Omega u \in \mathbf{H}^1(\Omega)$이고 $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$이다. $f_0 \in \mathcal{R}^2(\Omega - S)$가 연속일 때, $J_\Omega u$가 $-\operatorname{div}(\gamma\operatorname{grad} u) = J_\Omega f_0$을 약한 꼴로 만족하는 것은 정확히 $i = 1, 2$에서 $\Omega_i$의 모든 점에서 $-k_i\operatorname{lap} u_i = f_0$이고, $S$의 모든 점에서 $k_1\partial_1u_1 = k_2\partial_1u_2$일 때이다.
3. (고른 장 속의 원판) $\Omega \subseteq \mathbb{R}^2$가 유계 열린집합이고 $C(0, r) \subseteq \Omega$, $r > 0$, $k > 0$이며 $\gamma$가 $p = 0$일 때의 (1)의 것이라 하자.
   $$
   \begin{aligned}
   &(\lVert x \rVert \le r) \quad u(x) = \frac{2}{1 + k}\,x_1, \\
   &(\lVert x \rVert > r) \\
   &\quad u(x) = x_1 + \frac{1 - k}{1 + k}\cdot\frac{r^2x_1}{\lVert x \rVert^2}
   \end{aligned}
   $$
   로 정한 $u : \Omega \to \mathbb{R}$에 대하여 $J_\Omega u \in \mathbf{H}^1(\Omega)$이고, $J_\Omega u$는 $\Omega$에서 $-\operatorname{div}(\gamma\operatorname{grad} u) = 0$을 약한 꼴로 만족한다.
:::

:::english
The phrase "satisfies the equation in the weak form" is as in the entry on weak solutions of the Dirichlet problem. The coefficient in this entry is a function $\gamma$ with positive values, and the equation is $-\operatorname{div}(\gamma\operatorname{grad} u) = f$, that is, $A$ is $\gamma$ times the identity matrix and $c_0 = 0$, $F = 0$. The sets $\mathcal{R}^2$, the map $J_\Omega$, the space $\mathbf{H}^1(\Omega)$, the gradient, the Laplacian, the open disc $B(p, r)$ and the closed disc $C(p, r)$ are as in their entries. If $N$ is negligible and relatively closed in $\Omega$, the element of $\mathbf{L}^2(\Omega)$ given by $h \in \mathcal{R}^2(\Omega - N)$ is also written $J_\Omega h$.

1. (Two materials separated by a circle) Let $\Omega \subseteq \mathbb{R}^2$ be open, $C(p, r) \subseteq \Omega$, $r > 0$ and $k > 0$. Write $S = \{x : \lVert x - p \rVert = r\}$ and $\Omega_{\mathrm{e}} = \Omega - C(p, r)$, and let $\gamma$ be $k$ on $C(p, r)$ and $1$ on $\Omega_{\mathrm{e}}$. Let $u_{\mathrm{i}}$ be twice continuously differentiable on an open set containing $C(p, r)$ and $u_{\mathrm{e}}$ on an open set containing $\Omega - B(p, r)$, with $u_{\mathrm{i}} = u_{\mathrm{e}}$ at every point of $S$, and let the restrictions of $u_{\mathrm{e}}$, $\partial_1u_{\mathrm{e}}$, $\partial_2u_{\mathrm{e}}$ to $\Omega_{\mathrm{e}}$ be elements of $\mathcal{R}^2(\Omega_{\mathrm{e}})$. Define $u : \Omega \to \mathbb{R}$ to be $u_{\mathrm{i}}$ on $C(p, r)$ and $u_{\mathrm{e}}$ on $\Omega_{\mathrm{e}}$. Then $J_\Omega u \in \mathbf{H}^1(\Omega)$ and $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$. If $f_0 \in \mathcal{R}^2(\Omega - S)$ is continuous, then $J_\Omega u$ satisfies $-\operatorname{div}(\gamma\operatorname{grad} u) = J_\Omega f_0$ in the weak form in $\Omega$ exactly when the following three hold.
   - (a) $-k\operatorname{lap} u_{\mathrm{i}} = f_0$ at every point of $B(p, r)$.
   - (b) $-\operatorname{lap} u_{\mathrm{e}} = f_0$ at every point of $\Omega_{\mathrm{e}}$.
   - (c) At every point $x$ of $S$, with $\nu = r^{-1}(x - p)$, $k\langle \operatorname{grad} u_{\mathrm{i}}(x), \nu \rangle = \langle \operatorname{grad} u_{\mathrm{e}}(x), \nu \rangle$.
2. (Two materials separated by a plane) Let $n$ be a natural number, let $\Omega$ be the set of all $x \in \mathbb{R}^n$ with $a_j < x_j < b_j$ for all $j$ (where $a_j < b_j$), and let $a_1 < s < b_1$. Let $\Omega_1$, $\Omega_2$ and $S$ be the sets of points of $\Omega$ with $x_1 < s$, $x_1 > s$ and $x_1 = s$. Let $k_1$, $k_2$ be positive and let $\gamma$ be $k_1$ on $\Omega_1 \cup S$ and $k_2$ on $\Omega_2$. For $i = 1, 2$ let $u_i$ be twice continuously differentiable on an open set containing $\Omega_i \cup S$, let the restrictions of $u_i$ and all $\partial_ju_i$ to $\Omega_i$ be elements of $\mathcal{R}^2(\Omega_i)$, and let $u_1 = u_2$ at every point of $S$. Let $u$ be $u_1$ on $\Omega_1 \cup S$ and $u_2$ on $\Omega_2$. Then $J_\Omega u \in \mathbf{H}^1(\Omega)$ and $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$. If $f_0 \in \mathcal{R}^2(\Omega - S)$ is continuous, then $J_\Omega u$ satisfies $-\operatorname{div}(\gamma\operatorname{grad} u) = J_\Omega f_0$ in the weak form exactly when $-k_i\operatorname{lap} u_i = f_0$ at every point of $\Omega_i$ for $i = 1, 2$ and $k_1\partial_1u_1 = k_2\partial_1u_2$ at every point of $S$.
3. (A disc in a uniform field) Let $\Omega \subseteq \mathbb{R}^2$ be a bounded open set with $C(0, r) \subseteq \Omega$, $r > 0$, let $k > 0$, and let $\gamma$ be as in (1) with $p = 0$. Define $u : \Omega \to \mathbb{R}$ by
   $$
   \begin{aligned}
   &(\lVert x \rVert \le r) \quad u(x) = \frac{2}{1 + k}\,x_1, \\
   &(\lVert x \rVert > r) \\
   &\quad u(x) = x_1 + \frac{1 - k}{1 + k}\cdot\frac{r^2x_1}{\lVert x \rVert^2}.
   \end{aligned}
   $$
   Then $J_\Omega u \in \mathbf{H}^1(\Omega)$, and $J_\Omega u$ satisfies $-\operatorname{div}(\gamma\operatorname{grad} u) = 0$ in the weak form in $\Omega$.
:::

## 직관

구리와 나무를 붙인 판에서 열이 흐른다고 합시다. 온도는 맞닿은 면에서 이어져야 하고, 한쪽에서 나간 열은 다른 쪽으로 그대로 들어가야 합니다. 열의 흐름은 전도율에 온도의 기울기를 곱한 것이므로, 면을 가로지르는 방향의 기울기는 전도율이 작은 쪽에서 더 큽니다. 그래서 온도의 그래프는 맞닿은 면에서 꺾입니다.

꺾인 함수는 면에서 미분할 수 없으므로 방정식을 점마다 적으려면 면의 조건을 따로 적어야 합니다. 약한 꼴에는 그럴 필요가 없습니다. 식은 하나이고, 시험함수를 면에 걸쳐 놓으면 면의 조건이 저절로 나옵니다. 부분적분을 양쪽에서 따로 하면 면 위의 적분이 두 개 남고, 둘이 상쇄되어야 하기 때문입니다.

## 증명

:::idea
$\gamma\operatorname{grad} u$와 $\operatorname{grad} \varphi$의 내적의 적분을 두 조각으로 나누고 각각 발산 정리를 쓴다. 안쪽의 이차 도함수의 항과 맞닿은 면 위의 적분이 남는다. 안쪽의 항은 조각 안의 시험함수로, 면의 항은 면의 한 점 둘레에 모인 시험함수로 읽는다.
:::

:::hint
(1)에서 $\varphi$를 원 가까이에서만 $0$이 아닌 함수와, 원 가까이에서 $0$인 함수의 합으로 나누어라.
:::

:::hint
연속함수 $m$이 어떤 점에서 양수이면, 그 점 둘레에서만 $0$이 아닌 $0$ 이상인 시험함수를 곱해 적분해 보라.
:::

:::proof
**(1).** $S$는 부피가 $0$이고([[set-of-content-zero|부피가 0 인 집합]]) $\gamma$는 유계이며 $S$ 밖에서 연속이므로 상자마다 적분가능하다([[square-integrable-functions-on-an-open-set|열린집합에서 제곱적분가능한 함수]]의 (4)의 (ii)). $\gamma$의 값은 $1$과 $k$뿐이므로 계수의 조건이 성립한다. $u$는 $\Omega$에서 연속이고 $\Omega - S$에서 연속미분가능하다. 콤팩트 집합 $K \subseteq \Omega$에 대하여 $K \cap C(p, r)$와 $K - B(p, r)$는 콤팩트이고 각각 $\partial_ju_{\mathrm{i}}$와 $\partial_ju_{\mathrm{e}}$가 연속인 집합에 포함되므로, $\partial_ju$는 $K - S$에서 유계이다. $u$와 $\partial_ju$는 $B(p, r)$에서 유계이고 $\Omega_{\mathrm{e}}$에서 제곱적분가능하므로 $\Omega - S$에서 제곱적분가능하다([[integral-on-an-open-set|열린집합 위의 적분]]의 (5)의 (iii)). [[weak-derivatives-of-classical-functions|이미 아는 함수의 약한 도함수]]의 (2)의 (i)과 (ii)에 의해 $\mathsf{D}_j(J_\Omega u) = J_\Omega(\partial_ju)$이고 $J_\Omega u \in \mathbf{H}^1(\Omega)$이다.

$y(\theta) = (\cos\theta, \sin\theta)$로 쓰고
$$
\begin{aligned}
m(\theta) &= k\langle \operatorname{grad} u_{\mathrm{i}}(p + r\,y(\theta)), y(\theta) \rangle \\
&\quad - \langle \operatorname{grad} u_{\mathrm{e}}(p + r\,y(\theta)), y(\theta) \rangle
\end{aligned}
$$
로 두자. 모든 $\varphi \in C_c^1(\Omega)$에서
$$
\begin{aligned}
&\int_{\Omega - S} \gamma\langle \operatorname{grad} \varphi, \operatorname{grad} u \rangle \\
&\quad = -\int_{B(p, r)} \varphi\,k\operatorname{lap} u_{\mathrm{i}} \\
&\qquad - \int_{\Omega_{\mathrm{e}}} \varphi\operatorname{lap} u_{\mathrm{e}} \\
&\qquad + r\int_0^{2\pi} \varphi(p + r\,y(\theta))\,m(\theta)\,d\theta
\end{aligned}
$$
임을 보이자. 이 식을 (라)라 하자. $\varphi$가 콤팩트 집합 밖에서 $0$이고 $\operatorname{lap} u_{\mathrm{e}}$가 $\Omega - B(p, r)$에서 연속이므로 오른쪽의 적분은 모두 뜻이 있다.

안쪽에서는 $\varphi\operatorname{grad} u_{\mathrm{i}}$가 $C(p, r)$를 포함하는 열린집합에서 연속미분가능하고 그 발산은 $\varphi\operatorname{lap} u_{\mathrm{i}} + \langle \operatorname{grad} \varphi, \operatorname{grad} u_{\mathrm{i}} \rangle$이다. [[divergence-theorem-on-familiar-regions|낯익은 영역의 발산 정리]]의 (2)의 (ii)와 (i)에 의해
$$
\begin{aligned}
&\int_{C(p, r)} \langle \operatorname{grad} \varphi, \operatorname{grad} u_{\mathrm{i}} \rangle \\
&\quad = -\int_{C(p, r)} \varphi\operatorname{lap} u_{\mathrm{i}} \\
&\qquad + r\int_0^{2\pi} \varphi(p + r\,y(\theta)) \\
&\qquad\ \cdot \langle \operatorname{grad} u_{\mathrm{i}}(p + r\,y(\theta)), y(\theta) \rangle\,d\theta
\end{aligned}
$$
이고, 원판의 경계의 부피가 $0$이므로 왼쪽과 오른쪽의 $C(p, r)$를 $B(p, r)$로 바꾸어도 된다.

바깥에서는 $C(p, r)$가 콤팩트이므로 $C(p, R) \subseteq \Omega$인 $R > r$이 있다. $r < r' < R' < R$인 $r'$, $R'$을 잡고 $\chi$를 $C(p, r')$와 $B(p, R')$의 범프 함수([[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (2))라 하자. $(1 - \chi)\varphi$는 $C(p, r')$에서 $0$이므로 $\Omega_{\mathrm{e}}$로 제한하면 $C_c^1(\Omega_{\mathrm{e}})$의 원소이고, [[classical-and-weak-solutions|고전적 해와 약한 해]]의 (4)에 의해
$$
\begin{aligned}
&\int_{\Omega_{\mathrm{e}}} \langle \operatorname{grad}((1 - \chi)\varphi), \operatorname{grad} u_{\mathrm{e}} \rangle \\
&\quad = -\int_{\Omega_{\mathrm{e}}} (1 - \chi)\varphi\operatorname{lap} u_{\mathrm{e}}
\end{aligned}
$$
이다. $\chi\varphi$는 $B(p, R')$ 밖에서 $0$이므로, $r \le \lVert x - p \rVert \le R$인 점 전체의 집합에서 $\chi\varphi\operatorname{grad} u_{\mathrm{e}}$에 낯익은 영역의 발산 정리의 (2)의 (iii)을 쓰면 반지름이 $R$인 원의 항은 $0$이고
$$
\begin{aligned}
&\int_{\Omega_{\mathrm{e}}} \langle \operatorname{grad}(\chi\varphi), \operatorname{grad} u_{\mathrm{e}} \rangle \\
&\quad = -\int_{\Omega_{\mathrm{e}}} \chi\varphi\operatorname{lap} u_{\mathrm{e}} \\
&\qquad - r\int_0^{2\pi} \varphi(p + r\,y(\theta)) \\
&\qquad\ \cdot \langle \operatorname{grad} u_{\mathrm{e}}(p + r\,y(\theta)), y(\theta) \rangle\,d\theta
\end{aligned}
$$
이다. 안쪽의 식에 $k$를 곱해 세 식을 더하면 (라)이다.

$J_\Omega u$가 방정식을 약한 꼴로 만족하는 것은 정확히 모든 $\varphi \in C_c^1(\Omega)$에서 (라)의 왼쪽이 $\int_{\Omega - S} \varphi f_0$과 같을 때이다. (가), (나), (다)가 성립하면 $m = 0$이므로 그렇다. 거꾸로 그렇다고 하자. 디리클레 문제의 약한 해의 (5)의 (i)에 의해 $J_\Omega u$의 제한은 $B(p, r)$와 $\Omega_{\mathrm{e}}$에서 제한한 방정식을 약한 꼴로 만족하고, 거기서 계수는 상수이므로 고전적 해와 약한 해의 (2)에 의해 (가)와 (나)가 성립한다. 이것을 (라)에 넣으면 모든 $\varphi \in C_c^1(\Omega)$에서
$$
\int_0^{2\pi} \varphi(p + r\,y(\theta))\,m(\theta)\,d\theta = 0
$$
이다. $m$은 연속이다. $m(\theta_0) \ne 0$인 $\theta_0$이 있다고 하고 $q = p + r\,y(\theta_0)$이라 하자. $m(\theta)$는 점 $p + r\,y(\theta)$에만 의존하므로 $t > 0$이 충분히 작으면 $B(q, t) \subseteq \Omega$이고 $B(q, t) \cap S$의 점에서 $m$의 부호가 $m(\theta_0)$의 부호와 같다. $\varphi$를 $C(q, \frac{t}{4})$와 $B(q, \frac{t}{2})$의 범프 함수로 잡으면 위의 적분은 부호가 일정하고 영함수가 아닌 연속함수의 적분이므로 $0$이 아니다. 모순이므로 $m = 0$, 곧 (다)이다.

**(2).** $S$는 부피가 $0$이다. $J_\Omega u \in \mathbf{H}^1(\Omega)$라는 것과 약한 도함수의 식은 (1)에서처럼 이미 아는 함수의 약한 도함수의 (2)의 (i)과 (iii)에서 나온다. $\varphi \in C_c^1(\Omega)$가 콤팩트 집합 $K \subseteq \Omega$ 밖에서 $0$이라 하자. 모든 $j$에서 $a_j < \alpha_j < \beta_j < b_j$이고 $\alpha_1 < s < \beta_1$이며 $K$가 $\alpha_j < x_j < \beta_j$인 점들로 이루어지도록 $\alpha_j$, $\beta_j$를 잡는다. $n \ge 2$이면 $2 \le j$인 좌표의 닫힌 상자를 $R' = \{z \in \mathbb{R}^{n-1} : \alpha_{j+1} \le z_j \le \beta_{j+1}\}$이라 하고, $x_1$이 $t$이고 나머지 좌표가 $z$인 점을 $(t, z)$로 쓴다.

$h = \varphi\,\partial_ju_1$은 $x_1 \le s$인 쪽에서 연속미분가능하다. [[fubini-theorem-on-a-box|상자 위의 푸비니 정리]]의 (5)로 $j$번째 변수부터 적분하고 미적분학의 기본정리를 쓰면, $\alpha_1 \le x_1 \le s$이고 나머지 좌표가 $R'$에 드는 상자 위에서 $\partial_jh$의 적분은 $j \ge 2$이면 $0$이고 $j = 1$이면 $\int_{R'} h(s, z)\,dz$이다. $\varphi$가 상자의 다른 면에서 $0$이기 때문이다. $\partial_jh = (\partial_j\varphi)(\partial_ju_1) + \varphi\,\partial_j\partial_ju_1$이므로 $j$에 대하여 더하면
$$
\begin{aligned}
&\int_{\Omega_1} \langle \operatorname{grad} \varphi, \operatorname{grad} u_1 \rangle \\
&\quad = -\int_{\Omega_1} \varphi\operatorname{lap} u_1 \\
&\qquad + \int_{R'} \varphi(s, z)\,\partial_1u_1(s, z)\,dz
\end{aligned}
$$
이다. $\Omega_2$에서는 $S$가 아래 끝이므로 마지막 항의 부호가 반대이다. 따라서
$$
\begin{aligned}
&\int_{\Omega - S} \gamma\langle \operatorname{grad} \varphi, \operatorname{grad} u \rangle \\
&\quad = -\sum_{i=1}^{2} \int_{\Omega_i} \varphi\,k_i\operatorname{lap} u_i \\
&\qquad + \int_{R'} \varphi(s, z)\,m(z)\,dz
\end{aligned}
$$
이고, 여기서 $m(z) = k_1\partial_1u_1(s, z) - k_2\partial_1u_2(s, z)$이다. $n = 1$이면 $R'$ 위의 적분 대신 $x_1 = s$에서의 값 $\varphi(s)\bigl(k_1u_1'(s) - k_2u_2'(s)\bigr)$이 나온다. 나머지는 (1)과 같다. 조각의 방정식을 얻은 뒤, $S$의 점 $q$에서 $m \ne 0$이면 $q$ 둘레의 범프 함수를 $\varphi$로 잡아 모순을 얻는다.

**(3).** $u_{\mathrm{i}}(x) = \frac{2}{1 + k}x_1$은 $\mathbb{R}^2$에서, $u_{\mathrm{e}}(x) = x_1 + \frac{1 - k}{1 + k}r^2x_1\lVert x \rVert^{-2}$은 $\mathbb{R}^2 - \{0\}$에서 매끄럽다. $\lVert x \rVert = r$이면 $u_{\mathrm{e}}(x) = \bigl(1 + \frac{1 - k}{1 + k}\bigr)x_1 = \frac{2}{1 + k}x_1$이므로 둘은 $S$에서 같다. $x_1$의 라플라시안은 $0$이고, $v(x) = x_1\lVert x \rVert^{-2}$은 $\ln\lVert x \rVert$의 첫째 편도함수이다. $\ln\lVert x \rVert$는 [[harmonic-function-in-rn|ℝⁿ 의 조화함수]]의 (5)에 의해 조화함수이고 매끄러우므로, 편미분의 순서를 바꾸면 $\operatorname{lap} v = 0$이다. $\lVert x \rVert > r$인 $\Omega$의 점에서 $u_{\mathrm{e}}$와 그 편도함수는 유계이고 $\Omega$가 유계이므로 모두 제곱적분가능하다. $f_0 = 0$으로 (가)와 (나)가 성립한다. $x = ry$, $\lVert y \rVert = 1$일 때 $t > 0$에서 $u_{\mathrm{i}}(ty) = \frac{2}{1 + k}ty_1$, $u_{\mathrm{e}}(ty) = \bigl(t + \frac{1 - k}{1 + k}\cdot\frac{r^2}{t}\bigr)y_1$이므로, $t = r$에서의 도함수는
$$
\begin{aligned}
k\langle \operatorname{grad} u_{\mathrm{i}}(x), y \rangle &= \frac{2k}{1 + k}\,y_1, \\
\langle \operatorname{grad} u_{\mathrm{e}}(x), y \rangle &= \Bigl(1 - \frac{1 - k}{1 + k}\Bigr)y_1 \\
&= \frac{2k}{1 + k}\,y_1
\end{aligned}
$$
이다. 곧 (다)도 성립하고 (1)을 쓴다.
:::

## 예시와 반례

:::example[두 막대를 이은 구간]
$\Omega = (0, 1)$이고 $\gamma$가 $(0, \frac{1}{2}]$에서 $k > 0$, $(\frac{1}{2}, 1)$에서 $1$이라 합시다. $-(\gamma u')' = 1$이고 두 끝에서 $0$인 약한 해를 구합니다. $\mu = \frac{1 + 3k}{4(1 + k)}$로 두고
$$
\begin{aligned}
&\Bigl(0 \le x \le \frac{1}{2}\Bigr) \\
&\quad w(x) = \frac{1}{k}\Bigl(\mu x - \frac{x^2}{2}\Bigr), \\
&\Bigl(\frac{1}{2} \le x \le 1\Bigr) \\
&\quad w(x) = (1 - x)\Bigl(\frac{1 + x}{2} - \mu\Bigr)
\end{aligned}
$$
로 정합니다. 두 식은 $x = \frac{1}{2}$에서 $\frac{1}{4(1 + k)}$로 같고, 양쪽에서 $\gamma w' = \mu - x$입니다. 그래서 (2)의 조건이 모두 성립합니다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (3)에 의해 $J_\Omega w$는 $\mathbf{H}^1_0(\Omega)$에 들고, 이것이 약한 해입니다. $k = 1$이면 $w(x) = \frac{1}{2}x(1 - x)$입니다.
:::

:::example[(3)에서 $k$를 움직이기]
$k = 1$이면 $u = x_1$입니다. 두 물질이 같으므로 원판이 보이지 않습니다. $k$가 아주 크면 원판 안의 기울기 $\frac{2}{1 + k}$가 $0$에 가깝고, $k$가 $0$에 가까우면 원판 안의 기울기는 $2$에 가깝고 바깥쪽의 법선 도함수 $\frac{2k}{1 + k}y_1$이 $0$에 가깝습니다. 모든 $k > 0$에서 원판 안의 기울기는 상수입니다.
:::

:::counterexample[법선 도함수를 그대로 이은 함수]
(3)에서 $k \ne 1$이고 $u(x) = x_1$이라 합시다. $u$는 어디서나 매끄럽고 양쪽에서 $\operatorname{lap} u = 0$이지만 $S$에서 $k\nu_1 \ne \nu_1$인 점이 있으므로 (다)가 깨집니다. 그래서 $J_\Omega u$는 $-\operatorname{div}(\gamma\operatorname{grad} u) = 0$을 약한 꼴로 만족하지 않습니다. 조각마다 방정식을 만족하고 이음새가 매끄러운 것만으로는 모자랍니다.
:::

## 확인 질문

:::check[$S$의 점에서 $\gamma$의 값을 바꾸면 (1)의 결론이 바뀌는가?]
바뀌지 않습니다. $S$의 부피가 $0$이므로 $\mathsf{M}_\gamma$가 그대로입니다([[multiplication-operators-on-l2-of-an-open-set|유계 함수를 곱하는 작용소]]의 (2)의 (i)).
:::

:::check[(1)에서 접선 방향의 도함수는 어떤 관계인가?]
$S$에서 $u_{\mathrm{i}} = u_{\mathrm{e}}$이므로 원을 따라 미분한 값은 양쪽이 같습니다. 뛸 수 있는 것은 법선 방향의 도함수뿐이고, $k \ne 1$이면 그 값이 $0$이 아닌 점에서 실제로 뜁니다.
:::

:::check[양쪽에서 매끄럽지만 $S$에서 값이 뛰는 함수도 약한 꼴의 해가 될 수 있는가?]
상수만큼 뛰는 경우를 보면, 될 수 없습니다. 약한 꼴의 방정식은 $\mathbf{H}^1(\Omega)$의 원소에 대한 것인데, 이미 아는 함수의 약한 도함수의 (4)의 (iii)에 의해 원판의 지시함수가 주는 원소에는 약한 도함수가 없습니다. 매끄러운 함수에 그 상수배를 더한 것도 마찬가지입니다.
:::
