---
title: 경계 조건의 종류와 유일성
title_en: Boundary Value Problems for the Laplacian and Uniqueness
aliases: [라플라시안의 경계값 문제, 디리클레 조건, 노이만 조건, 로뱅 조건, 혼합 경계 조건, 노이만 문제의 양립 조건, 고전적 해의 유일성, Dirichlet problem, Neumann problem, Robin problem, mixed boundary condition, compatibility condition]
kind: definition
field: partial-differential-equations
msc: ["35J25", "35A02"]
level: grad
summary: 경계가 매끄러운 유계 열린집합에서 푸아송 방정식의 디리클레, 노이만, 로뱅, 혼합 문제와 그 고전적 해를 정의한다. 노이만 문제가 풀리려면 연결 성분마다 원천의 적분과 경계 자료의 적분이 같아야 함을 보이고, 네 문제의 해가 얼마나 정해지는지를 최대 원리와 그린의 첫째 항등식으로 증명한다. 로뱅 계수가 음수이면 유일성이 깨질 수 있다.
requires: [divergence-theorem-on-smooth-domains, surface-integral-on-a-smooth-boundary, bounded-domain-with-smooth-boundary, maximum-principle-on-a-compact-set, zero-derivative-on-connected-open-set, connected-component, integral-on-an-open-set, steady-state-models, vector-fields-and-forms, interior-and-closure, harmonic-function-in-rn, neumann-problem-in-weak-form]
sources:
  - ref: dionne-partial-differential-equations
    loc: "Laplace Equation 장의 첫머리의 문단 Dirichlet, Neumann, Mixed, Robin Boundary Conditions, laplace.tex:14–45; Uniqueness Theorem 과 증명, laplace.tex:549–572"
    checked: original
    note: "14–45행은 네 가지 경계 조건을 정하는 곳이다. 로뱅 조건을 상수 α 로 ∂_ν u + α(u − u₀) = 0 이라 적고 뉴턴의 법칙으로 설명한다. 이 항목은 계수를 경계 위의 연속함수 β 로 두고 오른쪽을 g 로 쓴다. 549–572행의 유일성 정리는 폐포에서 연속이고 안에서 조화인 두 함수의 차에 최대 원리를 쓴 것이고 (1)에 해당한다."
  - ref: dionne-partial-differential-equations
    loc: "Layer Potentials 절, 해의 공간 C_ν(Ω)의 정의, potential.tex:39–49; Problem N1 소절, potential.tex:629–719; Necessary condition for the Neumann Problem 소절, Proposition 의 첫째 항목과 증명, potential.tex:875–918"
    checked: original
    note: "조화함수의 노이만 문제에서 해의 차가 연결 성분마다 상수라는 것과 성분마다 자료의 적분이 0 이어야 한다는 것을, 경계를 안쪽으로 평행하게 옮긴 영역에서 그린 항등식을 쓰고 극한을 잡아 보인다. 이 항목은 원천 f 가 있는 경우로 적고, 경계까지의 그린 항등식을 바로 쓴다. 원문의 해는 법선 방향의 극한이 고르게 있는 함수이고 이 항목의 해는 C¹(Ω̄) 의 함수이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$\Omega \subseteq \mathbb{R}^n$은 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]이고 $\nu$는 바깥쪽 단위법벡터이다. $C^1(\overline{\Omega})$, $C^2(\Omega)$, 바깥쪽 법선도함수 $\partial_\nu u$는 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]], $\int_{\partial\Omega} h\,d\sigma$는 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]], $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $f : \Omega \to \mathbb{R}$는 유계인 연속함수이고 $g, \beta : \partial\Omega \to \mathbb{R}$는 연속함수이다.

**네 가지 경계값 문제.** 방정식은 모두
$$
\operatorname{lap} u = f \quad (\Omega\text{에서})
$$
이고, 경계에서의 조건과 **고전적 해**(classical solution) $u$가 들어야 하는 집합은 다음과 같다.

- (**디리클레 문제**) $\partial\Omega$에서 $u = g$이다. $u : \overline{\Omega} \to \mathbb{R}$는 연속이고 $\Omega$에서 두 번 연속미분가능하다.
- (**노이만 문제**) $\partial\Omega$에서 $\partial_\nu u = g$이다. $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이다.
- (**로뱅 문제**, Robin) $\partial\Omega$에서 $\partial_\nu u + \beta u = g$이다. $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이다. $\beta = 0$이면 노이만 문제이다.
- (**혼합 문제**) $\Gamma \subseteq \partial\Omega$가 주어지고, $\Gamma$에서 $u = g$, $\partial\Omega - \Gamma$에서 $\partial_\nu u = g$이다. $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이다.

아래에서 $V$가 $\Omega$의 [[connected-component|연결 성분]]이면 $V$도 경계가 매끄러운 유계 열린집합이고 $\partial V \subseteq \partial\Omega$이며, 성분은 유한 개이다(경계가 매끄러운 유계 열린집합의 (6)). 다음이 성립한다.

1. (디리클레 문제) 고전적 해는 많아야 하나이다.
2. (노이만 문제의 양립 조건) 고전적 해가 있으면 $\Omega$의 모든 연결 성분 $V$에서
   $$
   \int_V f = \int_{\partial V} g\,d\sigma
   $$
   이다. $n = 1$이고 $V = (a, b)$이면 $\int_a^b f = g(a) + g(b)$이고, $g(a) = -u'(a)$, $g(b) = u'(b)$이다.
3. (노이만 문제의 해의 차) $u$가 고전적 해라 하자. $\tilde{u} : \overline{\Omega} \to \mathbb{R}$가 같은 자료의 고전적 해인 것은 정확히 $\tilde{u} - u$가 $\Omega$의 연결 성분 $V$마다 $\overline{V}$에서 상수일 때이다.
4. (로뱅 문제) 모든 점에서 $\beta \ge 0$이라 하자. 두 고전적 해의 차는 $\Omega$의 연결 성분 $V$마다 $\overline{V}$에서 상수이고, $\partial V$에 $\beta > 0$인 점이 있는 $V$에서는 $0$이다. 특히 모든 연결 성분의 경계에 $\beta > 0$인 점이 있으면 고전적 해는 많아야 하나이다.
5. ($\beta < 0$인 로뱅 문제) $R > 0$, $\Omega = B(0, R)$이고 $\beta = -1/R$이면, $f = 0$, $g = 0$인 로뱅 문제는 고전적 해를 둘 이상 가진다. $1 \le j \le n$인 $j$와 실수 $c$마다 $u(x) = cx_j$가 해이다.
6. (혼합 문제) 두 고전적 해의 차는 $\Omega$의 연결 성분 $V$마다 $\overline{V}$에서 상수이고, $\Gamma \cap \partial V \ne \emptyset$인 $V$에서는 $0$이다. 특히 모든 연결 성분의 경계가 $\Gamma$의 점을 가지면 고전적 해는 많아야 하나이다.

이 항목은 해가 있는지를 말하지 않는다. (2)는 노이만 문제가 풀리기 위한 필요조건이다.
:::

:::english
Let $\Omega \subseteq \mathbb{R}^n$ be a bounded open set with smooth boundary and outward unit normal $\nu$. Let $f : \Omega \to \mathbb{R}$ be bounded and continuous and let $g, \beta : \partial\Omega \to \mathbb{R}$ be continuous.

**Four boundary value problems.** The equation is always
$$
\operatorname{lap} u = f \quad (\text{in } \Omega),
$$
and the condition on the boundary and the set to which a **classical solution** $u$ must belong are as follows.

- (**Dirichlet problem**) $u = g$ on $\partial\Omega$. Here $u : \overline{\Omega} \to \mathbb{R}$ is continuous, and twice continuously differentiable in $\Omega$.
- (**Neumann problem**) $\partial_\nu u = g$ on $\partial\Omega$, with $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$.
- (**Robin problem**) $\partial_\nu u + \beta u = g$ on $\partial\Omega$, with $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$. For $\beta = 0$ it is the Neumann problem.
- (**Mixed problem**) A set $\Gamma \subseteq \partial\Omega$ is given, $u = g$ on $\Gamma$ and $\partial_\nu u = g$ on $\partial\Omega - \Gamma$, with $u \in C^1(\overline{\Omega}) \cap C^2(\Omega)$.

If $V$ is a connected component of $\Omega$, then $V$ is again a bounded open set with smooth boundary, $\partial V \subseteq \partial\Omega$, and there are finitely many components. The following hold.

1. (Dirichlet problem) There is at most one classical solution.
2. (Compatibility for the Neumann problem) If a classical solution exists, then for every connected component $V$ of $\Omega$
   $$
   \int_V f = \int_{\partial V} g\,d\sigma.
   $$
   For $n = 1$ and $V = (a, b)$ this reads $\int_a^b f = g(a) + g(b)$, with $g(a) = -u'(a)$ and $g(b) = u'(b)$.
3. (Difference of Neumann solutions) Let $u$ be a classical solution. A function $\tilde{u} : \overline{\Omega} \to \mathbb{R}$ is a classical solution for the same data if and only if $\tilde{u} - u$ is constant on $\overline{V}$ for each connected component $V$ of $\Omega$.
4. (Robin problem) Let $\beta \ge 0$ everywhere. The difference of two classical solutions is constant on $\overline{V}$ for each connected component $V$ of $\Omega$, and is $0$ on those $V$ for which $\partial V$ contains a point with $\beta > 0$. In particular, if the boundary of every component contains a point with $\beta > 0$, there is at most one classical solution.
5. (Robin problem with $\beta < 0$) Let $R > 0$, $\Omega = B(0, R)$ and $\beta = -1/R$. Then the Robin problem with $f = 0$ and $g = 0$ has more than one classical solution: $u(x) = cx_j$ is a solution for every $j$ with $1 \le j \le n$ and every real $c$.
6. (Mixed problem) The difference of two classical solutions is constant on $\overline{V}$ for each connected component $V$ of $\Omega$, and is $0$ on those $V$ with $\Gamma \cap \partial V \ne \emptyset$. In particular, if the boundary of every component contains a point of $\Gamma$, there is at most one classical solution.

This item does not say whether solutions exist. Statement (2) is a necessary condition for the Neumann problem to be solvable.
:::

## 직관

방 안의 정상 상태의 온도를 정하려면 벽에서 무엇이 일어나는지 알아야 합니다. 벽의 온도를 재어 알려 주면 디리클레 문제입니다. 벽을 지나는 열의 양을 알려 주면 노이만 문제이고, 단열한 벽은 $g = 0$입니다. 바깥 공기에 식는 벽에서는 빠지는 열이 안팎의 온도차에 비례합니다. [[steady-state-models|정상 상태의 모형]]의 흐름 $X = -\gamma\operatorname{grad} u$로 적으면 $-\gamma\,\partial_\nu u = h(u - u_0)$이고, 정리하면 $\beta = h/\gamma > 0$이고 $g = \beta u_0$인 로뱅 문제입니다.

노이만 문제는 두 가지가 다릅니다. 단열한 방에서 난로를 계속 켜 두면 온도는 끝없이 오르고 정상 상태가 없습니다. 안에서 생기는 열과 벽으로 나가는 열이 맞아야 하고, 이것이 (2)입니다. 둘의 양이 맞아도 온도의 눈금을 정할 근거가 없습니다. 방 전체를 $1$도 올려도 흐르는 열은 같기 때문입니다. 그래서 해는 상수만큼 정해지지 않습니다. 방이 여럿이면 방마다 따로 맞아야 하고 상수도 방마다 하나씩 남습니다.

로뱅 조건에서 $\beta > 0$이면 벽이 온도를 바깥 온도 쪽으로 당깁니다. $\beta < 0$이면 더운 벽으로 열이 더 들어옵니다. 들어오는 열과 안에서 퍼지는 열이 꼭 맞는 모양이 있으면 그것을 얼마든지 더할 수 있어 유일성이 깨집니다.

(2)의 등식이 성립할 때 노이만 문제의 해가 있는지는 원판이나 상자 같은 영역에서는 [[neumann-problem-in-weak-form|약한 꼴의 노이만 문제]]가 약한 해로 답합니다.

## 증명

:::idea
두 해의 차 $w$는 자료가 $0$인 문제의 해이다. 디리클레 문제에는 최대 원리를 쓴다. 나머지에는 그린의 첫째 항등식을 $u = v = w$로 쓴다. 경계의 항이 $0$ 이하이면 $\operatorname{grad} w = 0$이다.
:::

:::hint
(4)에서 $\int_V \lVert \operatorname{grad} w \rVert^2 = -\int_{\partial V} \beta w^2\,d\sigma$입니다. 왼쪽과 오른쪽의 부호를 비교합니다.
:::

:::proof
$V$가 $\Omega$의 연결 성분이면 $u \in C^1(\overline{\Omega})$를 $\overline{V}$로 제한한 함수는 $C^1(\overline{V})$에 든다. $\partial V$의 점에서 $V$의 바깥쪽 단위법벡터는 $\nu$이므로 제한한 함수의 법선도함수도 $\partial_\nu u$이다.

**(1).** $K = \overline{\Omega}$는 콤팩트하다. $p \in \partial\Omega$이면 [[bounded-domain-with-smooth-boundary|경계가 매끄러운 유계 열린집합]]의 (2)의 (ii)에 의해 작은 $t > 0$에서 $p + t\nu(p) \notin K$이므로 $p \notin \operatorname{Int} K$이다. 따라서 $\operatorname{Int} K = \Omega$이고 $\partial K = \partial\Omega$이다. [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (4)를 쓴다.

**(2).** $f$는 유계인 연속함수이고 $V$는 조르당 가측이므로 $\operatorname{lap} u = f$는 $V$에서 절대적분가능하다. $V$에서 [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (4)의 마지막 식을 쓴다. $n = 1$이면 경계 위의 적분은 두 점에서의 값의 합이고 $\nu(a) = -1$, $\nu(b) = 1$이다.

**(3), (4), (6).** 같은 자료의 두 고전적 해의 차를 $w$라 하자. $w \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이고 $\operatorname{lap} w = 0$이다. 연결 성분 $V$에서 매끄러운 영역의 발산 정리와 그린 항등식의 (3)을 $u = v = w$로 쓰면
$$
\int_V \lVert \operatorname{grad} w \rVert^2 = \int_{\partial V} w\,\partial_\nu w\,d\sigma
$$
이다. 오른쪽의 $w\,\partial_\nu w$는 노이만 문제에서 $0$이고, 로뱅 문제에서 $-\beta w^2$이며, 혼합 문제에서는 $\Gamma$의 점에서 $w = 0$이고 다른 점에서 $\partial_\nu w = 0$이므로 $0$이다. 세 경우에 모두 오른쪽은 $0$ 이하이다. 왼쪽은 $0$ 이상인 연속함수의 적분이므로 둘 다 $0$이고, [[integral-on-an-open-set|열린집합 위의 적분]]의 (7)의 (i)에 의해 $V$에서 $\operatorname{grad} w = 0$이다. [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 (4)에 의해 $w$는 $V$에서 상수이고, 연속이므로 $\overline{V}$에서 어떤 상수 $c$이다.

로뱅 문제에서 $p \in \partial V$이고 $\beta(p) > 0$이라 하자. $\int_{\partial V} \beta w^2\,d\sigma = 0$이고 $\beta w^2 \ge 0$이므로 [[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (1)에 의해 $\partial V$에서 $\beta w^2 = 0$이다. 따라서 $\beta(p)c^2 = 0$이고 $c = 0$이다. 혼합 문제에서 $p \in \Gamma \cap \partial V$이면 $c = w(p) = 0$이다.

(3)의 거꾸로를 보인다. $\tilde{u} - u$가 연결 성분 $V$마다 $\overline{V}$에서 상수라 하자. 성분은 유한 개이고 그 폐포들은 서로소인 닫힌집합이며 합집합이 $\overline{\Omega}$이므로 $\tilde{u} - u$는 $\overline{\Omega}$에서 연속이다. $\Omega$에서 그 편도함수는 모두 $0$이므로 $\tilde{u} \in C^1(\overline{\Omega}) \cap C^2(\Omega)$이고 $\operatorname{lap} \tilde{u} = f$, $\partial_\nu \tilde{u} = g$이다.

**(5).** $u(x) = cx_j$는 조화함수이고 $\overline{\Omega}$까지 연속미분가능하다. $\partial\Omega$에서 $\nu(x) = x/R$이므로 $\partial_\nu u = cx_j/R = -\beta u$이다.
:::

## 예시와 반례

:::example[원판의 노이만 문제]
평면의 단위 원판에서 $f = 1$이고 $g$가 상수 $c$라 합시다. (2)는 $\pi = 2\pi c$이므로 $c = \frac12$이어야 합니다. 이때 $u(x) = \frac14\lVert x \rVert^2$이 해입니다. $\operatorname{lap} u = 1$이고 경계에서 $\partial_\nu u = \frac12$입니다. 원판은 연결이므로 (3)에 의해 모든 해는 여기에 상수를 더한 것입니다. $c = 0$이면 해가 없습니다.
:::

:::example[구간의 로뱅 문제와 $\beta$의 부호]
$\Omega = (0, 1)$이고 $\beta$가 상수, $f = 0$, $g = 0$이라 합시다. $u'' = 0$에서 $u(x) = a + bx$이고 경계 조건은 $-b + \beta a = 0$과 $b + \beta(a + b) = 0$입니다. 첫 식의 $b = \beta a$를 둘째 식에 넣으면 $\beta(\beta + 2)a = 0$입니다. 따라서 $0$이 아닌 해가 있는 것은 $\beta = 0$일 때와 $\beta = -2$일 때뿐입니다. $\beta = 0$이면 상수함수가, $\beta = -2$이면 $1 - 2x$가 해입니다. 반지름이 $\frac12$인 공에서 $-1/R = -2$이므로 (5)와 맞습니다. $\beta = -1$이면 음수인데도 해가 하나입니다. $\beta < 0$은 유일성의 증명이 막히는 경우이고, 유일성이 언제나 깨진다는 뜻은 아닙니다.
:::

:::counterexample[전체의 양만 맞은 노이만 문제]
평면에서 $\Omega = B(0, 1) \cup \{x : 2 < \lVert x \rVert < 3\}$이라 하고, 원판에서 $f = 1$, 고리에서 $f = -\frac15$, $g = 0$이라 합시다. 넓이가 $\pi$와 $5\pi$이므로 $\int_\Omega f = 0 = \int_{\partial\Omega} g\,d\sigma$입니다. 그러나 원판에서 $\int_V f = \pi \ne 0$이므로 (2)에 의해 고전적 해가 없습니다. 두 방 사이에는 열이 지나갈 길이 없습니다.
:::

:::counterexample[조건이 바뀌는 점에서 기울기가 커지는 혼합 문제]
위쪽 반평면에서 극좌표로 $u = \sqrt{r}\sin(\theta/2)$($0 \le \theta \le \pi$)라 합시다. $u$는 $\sqrt{z}$의 허수부분이므로 조화함수입니다. $\theta = 0$인 반직선에서 $u = 0$이고, $\theta = \pi$인 반직선에서는 $\partial_\theta u = \frac12\sqrt{r}\cos(\pi/2) = 0$이므로 법선도함수가 $0$입니다. 두 조건이 만나는 원점 가까이에서 $\lVert \operatorname{grad} u \rVert = \frac{1}{2\sqrt{r}}$은 얼마든지 커집니다. 이처럼 혼합 문제에는 자연스러운 해가 $C^1(\overline{\Omega})$에 들지 않는 일이 있습니다. (6)은 $C^1(\overline{\Omega})$에 드는 해끼리만 비교합니다.
:::

## 확인 질문

:::check[디리클레 문제의 유일성도 그린의 첫째 항등식으로 증명할 수 있습니까?]
두 해가 모두 $C^1(\overline{\Omega})$에 들면 할 수 있습니다. 차 $w$가 경계에서 $0$이므로 $\int_\Omega \lVert \operatorname{grad} w \rVert^2 = 0$이고, $w$는 연결 성분마다 상수이며 그 경계에서 $0$입니다. 디리클레 문제의 고전적 해는 경계에서 연속이기만 하면 되고 $\partial_\nu w$가 없을 수 있습니다. 그래서 (1)은 최대 원리를 씁니다.
:::

:::check[경계 전체에서 $u = g$와 $\partial_\nu u = h$를 함께 정해도 됩니까?]
일반으로는 해가 없습니다. (1)에 의해 $u = g$만으로 해는 많아야 하나이고, 해가 있으면 그 $\partial_\nu u$는 이미 정해져 있습니다. 그것이 우연히 $h$와 같을 때에만 두 조건이 함께 맞습니다. $f = 0$, $g = 0$이면 해는 $0$뿐이므로 $h = 0$이어야 합니다.
:::
