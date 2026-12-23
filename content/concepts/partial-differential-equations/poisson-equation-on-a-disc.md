---
title: 원판의 푸아송 방정식
title_en: Poisson's Equation on a Disc
aliases: [원판에서 푸아송 방정식의 디리클레 문제, Dirichlet problem for Poisson's equation on a disc, inhomogeneous Dirichlet problem on a disc]
kind: theorem
field: partial-differential-equations
msc: ["35J25", "35J05", "31A10"]
level: undergrad
summary: "닫힌 원판을 품는 열린집합에서 두 번 연속미분가능한 g 와 원 위의 연속함수를 주면, 원판 안에서 라플라시안이 g 이고 원 위에서 주어진 값을 갖는 해가 정확히 하나 있다. 해의 크기는 경계값의 크기와 g 의 크기로 눌린다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, second-partial-derivatives, vector-fields-and-forms, maximum-principle-on-a-compact-set, distance-to-a-set, extreme-value-theorem-for-compact-spaces, rules-for-k-times-continuously-differentiable-maps, logarithmic-potential, dirichlet-problem-on-a-disc]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "Green's Functions 절, laplace.tex:1596–1704 (정리와 증명)"
    checked: original
    note: "경계가 두 번 연속미분가능하고 유계인 열린집합에서, 적분가능한 f 와 경계값 0 에 대한 해를 그린 함수와 f 의 곱의 적분으로 적는다. 방정식은 초함수의 뜻으로 성립한다. 이 항목은 원판에서만 다루고, g 가 두 번 연속미분가능하다고 가정하여 고전적 해를 얻는다. 해는 로그 퍼텐셜과 디리클레 문제의 해의 합으로 만든다. 출처의 증명도 해를 기본해와 f 의 합성곱에서 조화함수를 뺀 것으로 나누어 쓴다."
  - ref: lebl-diffyqs
    loc: "4.10절 Dirichlet problem in the circle and the Poisson kernel, Exercise 4.10.103 (p.272)"
    checked: original
    note: "a)는 단위원판에서 라플라시안이 −1 이고 경계값이 0 인 함수를 거리만의 함수로 찾게 한다. 예시 'g = 1 이고 경계값이 0 인 경우'와 부호만 다르다. b)는 경계값을 sin(2θ)로 바꾼 문제를 중첩으로 풀게 하며, 확인 질문 '단위원판에서 라플라시안이 1 이고 경계값이 x₁ 인 해는 무엇인가?'와 같은 방법이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$\mathbb{R}^2$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|유클리드 거리]]를 준다. 열린 공 $B(p, R)$와 닫힌 공 $C(p, R)$는 [[open-ball|열린 공과 닫힌 공]], 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이다.

$p \in \mathbb{R}^2$이고 $R$는 양수이며 $S = \{x : \lVert x - p \rVert = R\}$라 하자. $W$는 $C(p, R)$를 포함하는 $\mathbb{R}^2$의 열린집합이고 $g : W \to \mathbb{R}$는 두 번 연속미분가능하며 $\varphi : S \to \mathbb{R}$는 연속이라 하자.

**원판의 푸아송 방정식의 해.** 연속함수 $u : C(p, R) \to \mathbb{R}$가 $B(p, R)$에서 두 번 연속미분가능하고, $B(p, R)$의 모든 점에서 $\operatorname{lap} u = g$이며, $S$의 모든 점에서 $u = \varphi$일 때 $u$를 **자료 $g$, $\varphi$에 대한 해**라 한다.

다음이 성립한다.

1. (해 하나) 두 번 연속미분가능한 $w : \mathbb{R}^2 \to \mathbb{R}$가 있어 $C(p, R)$의 모든 점에서 $\operatorname{lap} w = g$이다.
2. (존재와 유일성) 자료 $g$, $\varphi$에 대한 해는 정확히 하나 있다. $w$가 (1)의 함수이고 $h$가 $C(p, R)$에서 경계값이 $\varphi - w$인 [[maximum-principle-on-a-compact-set|디리클레 문제]]의 해이면, 그 해는 $C(p, R)$에서의 $w + h$이다.
3. (어림) $\beta$, $M$은 $0$ 이상인 실수이다.
   - (i) $u$가 자료 $g$, $\varphi$에 대한 해이고 $S$에서 $|\varphi| \le \beta$, $B(p, R)$에서 $|g| \le M$이면, $C(p, R)$의 모든 점 $x$에서
     $$
     \begin{aligned}
     &|u(x)| \\
     &\ \le \beta + \frac{M}{4}\bigl(R^2 - \lVert x - p \rVert^2\bigr) \\
     &\ \le \beta + \frac{MR^2}{4}
     \end{aligned}
     $$
     이다.
   - (ii) $g_1, g_2 : W \to \mathbb{R}$가 두 번 연속미분가능하고 $\varphi_1, \varphi_2 : S \to \mathbb{R}$가 연속이며, $S$에서 $|\varphi_1 - \varphi_2| \le \beta$, $B(p, R)$에서 $|g_1 - g_2| \le M$이라 하자. $u_1$, $u_2$가 각각 자료 $g_1$, $\varphi_1$과 자료 $g_2$, $\varphi_2$에 대한 해이면 $C(p, R)$에서 $|u_1 - u_2| \le \beta + MR^2/4$이다.
:::

:::english
Let $p \in \mathbb{R}^2$, $R > 0$ and $S = \{\lVert x - p \rVert = R\}$. Let $W \subseteq \mathbb{R}^2$ be an open set containing $C(p, R)$, let $g : W \to \mathbb{R}$ be twice continuously differentiable and let $\varphi : S \to \mathbb{R}$ be continuous. A solution for the data $g$, $\varphi$ is a continuous function $u$ on $C(p, R)$ that is twice continuously differentiable in $B(p, R)$ with $\operatorname{lap} u = g$ there and $u = \varphi$ on $S$.

1. (One solution of the equation) There is a twice continuously differentiable $w : \mathbb{R}^2 \to \mathbb{R}$ with $\operatorname{lap} w = g$ on $C(p, R)$.
2. (Existence and uniqueness) There is exactly one solution for the data $g$, $\varphi$. It is $w + h$ on $C(p, R)$, where $w$ is as in (1) and $h$ solves the Dirichlet problem on $C(p, R)$ with boundary values $\varphi - w$.
3. (Estimates) Let $\beta, M \ge 0$. (i) If $u$ is the solution, $|\varphi| \le \beta$ on $S$ and $|g| \le M$ in $B(p, R)$, then $|u(x)| \le \beta + \frac{M}{4}(R^2 - \lVert x - p \rVert^2) \le \beta + MR^2/4$ on $C(p, R)$. (ii) If $u_1$, $u_2$ are the solutions for data $g_1$, $\varphi_1$ and $g_2$, $\varphi_2$ of the same kind with $|\varphi_1 - \varphi_2| \le \beta$ on $S$ and $|g_1 - g_2| \le M$ in $B(p, R)$, then $|u_1 - u_2| \le \beta + MR^2/4$ on $C(p, R)$.
:::

## 직관

오른쪽 $g$와 경계값 $\varphi$를 한꺼번에 맞추려 하지 않고 하나씩 맞춥니다. 먼저 경계값은 잊고 라플라시안이 $g$인 함수 $w$를 아무거나 하나 찾습니다. $w$는 원 위에서 엉뚱한 값을 가집니다. 그 어긋난 만큼, 곧 $\varphi - w$를 경계값으로 갖는 조화함수 $h$를 더하면 원 위의 값이 $\varphi$로 고쳐집니다. $h$의 라플라시안은 $0$이므로 $\operatorname{lap} w = g$는 그대로 남습니다.

첫 단계는 로그 퍼텐셜이, 둘째 단계는 푸아송 적분이 해 줍니다. 다만 로그 퍼텐셜은 평면 전체에서 정해지고 멀리서 $0$인 함수를 원합니다. 그래서 $g$에, 원판에서는 $1$이고 조금 밖에서는 $0$이 되는 매끄러운 함수를 곱합니다. 원판 안의 $g$는 달라지지 않습니다. $g$가 원판보다 조금 큰 열린집합에서 정해져 있다는 가정이 이 자리에 쓰입니다.

어림 (3)은 $g$의 크기가 해에 끼치는 영향이 원에 가까울수록 작다는 것을 말합니다. 원 위에서는 값이 $\varphi$로 묶여 있기 때문입니다.

## 증명

:::idea
$g$에 매끄러운 자르기 함수를 곱해 평면 전체의 함수로 만들고 로그 퍼텐셜을 씁니다. 나머지는 원판의 디리클레 문제와 최대 원리입니다.
:::

:::hint
$0 \le \sigma \le 1$에서 $6\sigma^5 - 15\sigma^4 + 10\sigma^3$인 함수는 $\sigma = 0$과 $\sigma = 1$에서 도함수와 이계도함수가 모두 $0$입니다.
:::

:::hint
$C(p, R)$의 점에서 $W$의 여집합까지의 거리에는 양수인 최솟값이 있습니다.
:::

:::proof
**1의 증명.** *조금 큰 원판.* $R < R_2$이고 $C(p, R_2) \subseteq W$인 실수 $R_2$가 있음을 보이자. $W = \mathbb{R}^2$이면 $R_2 = R + 1$로 둔다. 아니면 $\mathbb{R}^2 - W$는 공집합이 아닌 닫힌집합이고, [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 $x$에서의 값이 $\operatorname{dist}(x, \mathbb{R}^2 - W)$인 함수는 연속이고 $W$에서 양수이다. $C(p, R)$는 공집합이 아니고 콤팩트이므로 [[extreme-value-theorem-for-compact-spaces|콤팩트 공간 위의 연속 실함수의 최댓값과 최솟값]]의 (2)에 의해 이 함수는 $C(p, R)$에서 최솟값 $d > 0$을 갖는다. $R_2 = R + d/2$로 두자. $R < \lVert y - p \rVert \le R_2$이면 $z = p + R\lVert y - p \rVert^{-1}(y - p)$는 $C(p, R)$의 점이고 $\lVert y - z \rVert = \lVert y - p \rVert - R < d$이므로 $y \in W$이다.

*자르기 함수.* 실함수 $\chi : \mathbb{R} \to \mathbb{R}$를 $\sigma \le 0$에서 $0$, $\sigma \ge 1$에서 $1$, $0 \le \sigma \le 1$에서 $6\sigma^5 - 15\sigma^4 + 10\sigma^3$으로 정하자. 셋째 식의 $\sigma = 0$, $1$에서의 값은 $0$, $1$이고, 도함수는 $30\sigma^2(1 - \sigma)^2$, 이계도함수는 $60\sigma(1 - \sigma)(1 - 2\sigma)$이며 이것들은 $\sigma = 0$과 $\sigma = 1$에서 $0$이다. 따라서 이어지는 두 점에서 양쪽의 미분계수가 같고, $\chi$는 두 번 미분가능하며 이계도함수는 연속이다. $y \in \mathbb{R}^2$에 대하여
$$
\eta(y) = \chi\Bigl(\frac{R_2^2 - \lVert y - p \rVert^2}{R_2^2 - R^2}\Bigr)
$$
라 하자. $\lVert y - p \rVert^2$은 좌표의 다항식이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)와 (6)에 의해 $\eta$는 두 번 연속미분가능하다. $y \in C(p, R)$이면 괄호 안이 $1$ 이상이므로 $\eta(y) = 1$이고, $\lVert y - p \rVert \ge R_2$이면 괄호 안이 $0$ 이하이므로 $\eta(y) = 0$이다.

*평면 전체로 넓히기.* $y \in W$이면 $f(y) = \eta(y)g(y)$, $y \notin W$이면 $f(y) = 0$이라 하자. $f$는 열린집합 $W$에서 두 번 연속미분가능하고, 열린집합 $\{y : \lVert y - p \rVert > R_2\}$에서 $0$이다. $y \notin W$이면 $\lVert y - p \rVert > R_2$이므로 이 두 열린집합의 합집합은 $\mathbb{R}^2$이고, $f$는 $\mathbb{R}^2$에서 두 번 연속미분가능하다. $M_0 = \lVert p \rVert + R_2$라 하면 $\lVert y \rVert > M_0$일 때 $\lVert y - p \rVert > R_2$이므로 $f(y) = 0$이다. $w$를 $f$의 [[logarithmic-potential|로그 퍼텐셜]]이라 하자. 그 항목의 (2)에 의해 $w$는 두 번 연속미분가능하고 $\operatorname{lap} w = f$이다. $C(p, R)$에서 $f = \eta g = g$이다.

**2의 증명.** $w$는 $S$에서 연속이므로 [[dirichlet-problem-on-a-disc|원판의 디리클레 문제]]의 (2)에 의해 $C(p, R)$에서 경계값이 $\varphi - w$인 해 $h$가 있다. $u = w + h$는 $C(p, R)$에서 연속이고, $B(p, R)$에서 두 번 연속미분가능하며 $\operatorname{lap} u = g + 0 = g$이고, $S$에서 $u = w + (\varphi - w) = \varphi$이다. 두 해는 $B(p, R)$에서 라플라시안이 같고 $S$에서 같으므로 콤팩트 집합의 최대 원리의 (4)에 의해 같다. $C(p, R)$의 내부는 $B(p, R)$이고 경계는 $S$이다.

**3의 증명.** (i) 콤팩트 집합의 최대 원리의 (5)에서 $n = 2$, $K = C(p, R)$, $\rho = R$로 둔 것이다.

(ii) $u_1 - u_2$는 자료 $g_1 - g_2$, $\varphi_1 - \varphi_2$에 대한 해이므로 (i)을 쓴다.
:::

## 예시와 반례

:::example[g = 1 이고 경계값이 0 인 경우]
$\operatorname{lap}\lVert x - p \rVert^2 = 4$이므로 해는
$$
u(x) = \frac{\lVert x - p \rVert^2 - R^2}{4}
$$
입니다. $\beta = 0$, $M = 1$로 두면 (3)의 (i)의 첫 부등식이 원판의 모든 점에서 등식입니다. 따라서 상수 $1/4$은 더 작은 수로 바꿀 수 없습니다.
:::

:::example[단위원판에서 g 가 다항식인 두 경우]
$p = 0$, $R = 1$이고 경계값이 $0$이라 합니다. $\operatorname{lap}\lVert x \rVert^4 = 16\lVert x \rVert^2$이므로 $g(x) = \lVert x \rVert^2$의 해는 $(\lVert x \rVert^4 - 1)/16$입니다. $\operatorname{lap}(x_1\lVert x \rVert^2) = 8x_1$이므로 $g(x) = x_1$의 해는 $x_1(\lVert x \rVert^2 - 1)/8$입니다.
:::

:::counterexample[끊어진 g = (x₁ > 0 에서 1, 나머지에서 0)]
$x_1 > 0$이면 $g(x) = 1$, $x_1 \le 0$이면 $g(x) = 0$이라 합니다. 원점을 중심으로 하는 원판에서 이 $g$에 대한 해는 없습니다. $u$가 $B(0, R)$에서 두 번 연속미분가능하면 $\operatorname{lap} u$는 연속인데 $g$는 원점에서 연속이 아니기 때문입니다. $g$의 매끄러움에 관한 가정을 모두 없앨 수는 없습니다.
:::

:::remark[(1)의 함수는 하나가 아니다]
$w$가 (1)의 조건을 만족하면 $\mathbb{R}^2$ 위의 조화함수를 더한 것도 그렇습니다. (2)의 해 $w + h$는 $w$를 고르는 방법에 따르지 않습니다. $w$를 바꾸면 $h$가 그만큼 바뀝니다.
:::

## 확인 질문

:::check[g 가 원판에서 0 이상이고 경계값이 0 이면 해의 부호는 어떠한가?]
$C(p, R)$에서 $u \le 0$입니다. $\operatorname{lap} u = g \ge 0$이므로 [[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]의 (2)의 (i)에 의해 $u$의 최댓값은 원 위에서 나오고, 원 위의 값은 $0$입니다.
:::

:::check[단위원판에서 라플라시안이 1 이고 경계값이 x₁ 인 해는 무엇인가?]
$x_1 + (\lVert x \rVert^2 - 1)/4$입니다. $x_1$은 조화함수이고 원 위에서 $x_1$이며, 둘째 항은 라플라시안이 $1$이고 원 위에서 $0$입니다. (2)에 의해 해는 이것뿐입니다.
:::
