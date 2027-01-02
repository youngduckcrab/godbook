---
title: 무게를 준 평균과 강한 최소 원리
title_en: Weighted Means and the Strong Minimum Principle
aliases: [초조화함수, 강한 최대 원리, superharmonic function, strong minimum principle, strong maximum principle]
kind: theorem
field: partial-differential-equations
msc: ["35B50", "31B05", "35B05"]
level: undergrad
summary: "라플라시안이 0 이하인 함수를 둥근 무게로 평균하면, 반지름이 커질수록 평균이 줄고 평균은 중심의 값을 넘지 않는다. 그래서 연결 열린집합에서 이런 함수가 안의 한 점에서 가장 작은 값을 가지면 상수함수이고, 0 이상인 것은 어디서나 0 이거나 어디서나 양수이다. 경계에 관한 가정은 없다."
requires: [norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, mollification-in-l2, integral-on-an-open-set, second-partial-derivatives, vector-fields-and-forms, zero-derivative-on-connected-open-set, derivative-and-monotonicity, harmonic-function-in-rn, weyl-lemma, smooth-bump-functions, connected-space, derivatives-of-cosine-and-sine, change-of-variables-on-open-sets, convexity-by-derivatives]
proof: full
sources:
  - ref: dionne-partial-differential-equations
    loc: "라플라스방정식 장의 Maximum Principle 절, laplace.tex:417–429 (버금조화함수의 정의), laplace.tex:437–480 (라플라시안의 부호로 하는 판정), laplace.tex:482–527 (Maximum Principle)"
    checked: original
    note: "출처는 구면 위의 평균으로 버금조화함수(subharmonic)를 정의하고, 두 번 연속미분가능한 함수에서는 그것이 라플라시안이 0 이상인 것과 같음을 보인 뒤, 폐포까지 연속이고 연결 열린집합에서 버금조화인 함수가 안에서 상한을 가지면 상수임을 증명한다. 이 항목은 부호를 바꾼 꼴을 진술하고, 구면 위의 평균 대신 매끄러운 무게 ϱ_ε 로 한 평균을 쓰며, 폐포에서의 연속을 가정하지 않는다. 값이 가장 큰 점의 집합이 열려 있고 닫혀 있음을 보이는 마지막 단계는 출처와 같다."
  - ref: fernandez-real-ros-oton-elliptic-regularity
    loc: "1.2절 A review on the Laplace equation, 식 (1.12) (p.10), 식 (1.20) (p.17), Lemma 1.15 (Hopf Lemma, p.16)"
    checked: original
    note: "식 (1.20)은 약한 뜻으로 라플라시안이 0 이하인 함수의 공 위의 평균이 반지름에 대하여 늘어나지 않는다는 것이고, 출처는 구면 위의 평균을 반지름으로 미분한 식 (1.12)에서 나온다고만 적는다. (1)은 두 번 연속미분가능한 함수에서 무게를 ϱ_ε 로 바꾼 것이다. Lemma 1.15 는 안쪽 공 조건(interior ball condition)을 만족하는 영역에서 양수인 조화함수가 경계까지의 거리의 상수배 이상이라는 것으로 경계 가까이의 정보까지 준다. (3)은 안쪽에서 양수라는 것만 말한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$에는 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$과 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 준다. $\Omega$는 $\mathbb{R}^n$의 [[open-set-in-metric-space|열린집합]]이고 유계가 아니어도 된다. $C(x, R)$는 [[open-ball|닫힌 공]], 무게 $\varrho_\varepsilon$은 [[mollification-in-l2|𝐋² 의 원소를 매끄럽게 하기]]의 것이며, $\int_\Omega$는 [[integral-on-an-open-set|열린집합 위의 적분]]이다. 두 번 연속미분가능은 [[second-partial-derivatives|이계 편도함수]], $\operatorname{lap}$은 [[vector-fields-and-forms|벡터장과 형식: 그래디언트, 컬, 발산]]의 것이고, 연결 열린집합은 [[zero-derivative-on-connected-open-set|연결 열린집합에서 전미분이 0 이면 상수]]의 것이다. (1)–(3)에서 $v : \Omega \to \mathbb{R}$는 두 번 연속미분가능하고 $\Omega$의 모든 점에서 $\operatorname{lap} v \le 0$이다. 이런 함수를 **초조화함수**(superharmonic function)라 한다.

1. (평균은 반지름이 커지면 줄어든다) $x \in \Omega$이고 $R$는 $C(x, R) \subseteq \Omega$인 양수라 하자. $0 < \varepsilon \le R$에서
   $$
   m(\varepsilon) = \int_\Omega v(y)\,\varrho_\varepsilon(x - y)\,dy
   $$
   로 정한 함수 $m : (0, R] \to \mathbb{R}$는 [[derivative-and-monotonicity|단조감소]]이고, $0 < \varepsilon \le R$인 모든 $\varepsilon$에서 $m(\varepsilon) \le v(x)$이며, $\varepsilon \to 0$일 때 $m(\varepsilon) \to v(x)$이다.
2. (강한 최소 원리) $\Omega$가 연결이고 $x_0 \in \Omega$라 하자. $\Omega$의 모든 점 $x$에서 $v(x_0) \le v(x)$이면 $v$는 상수함수이다.
3. ($0$ 이거나 양수) $\Omega$가 연결이고 $\Omega$의 모든 점에서 $v \ge 0$이면, $\Omega$의 모든 점에서 $v = 0$이거나 $\Omega$의 모든 점에서 $v > 0$이다.
4. (강한 최대 원리) $\Omega$가 연결이고, $w : \Omega \to \mathbb{R}$가 두 번 연속미분가능하며 $\Omega$의 모든 점에서 $\operatorname{lap} w \ge 0$이라 하자. $x_0 \in \Omega$가 있어 $\Omega$의 모든 점 $x$에서 $w(x) \le w(x_0)$이면 $w$는 상수함수이다. 특히 $\Omega$ 위의 [[harmonic-function-in-rn|조화함수]]가 $\Omega$의 한 점에서 최댓값이나 최솟값을 가지면 상수함수이다.
:::

:::english
Let $n$ be a natural number, let $\Omega \subseteq \mathbb{R}^n$ be open (not necessarily bounded), and let $\varrho_\varepsilon$ be the standard smooth weight supported in the closed ball of radius $\varepsilon$ about the origin. In (1)–(3) the function $v : \Omega \to \mathbb{R}$ is twice continuously differentiable with $\operatorname{lap} v \le 0$ at every point of $\Omega$. Such a function is called **superharmonic**.

1. (The mean decreases as the radius grows) Let $x \in \Omega$ and let $R > 0$ satisfy $C(x, R) \subseteq \Omega$. The function $m : (0, R] \to \mathbb{R}$ given by
   $$
   m(\varepsilon) = \int_\Omega v(y)\,\varrho_\varepsilon(x - y)\,dy
   $$
   is decreasing, $m(\varepsilon) \le v(x)$ for every $0 < \varepsilon \le R$, and $m(\varepsilon) \to v(x)$ as $\varepsilon \to 0$.
2. (Strong minimum principle) Let $\Omega$ be connected and $x_0 \in \Omega$. If $v(x_0) \le v(x)$ for every $x \in \Omega$, then $v$ is constant.
3. (Zero or positive) If $\Omega$ is connected and $v \ge 0$ on $\Omega$, then either $v = 0$ at every point of $\Omega$ or $v > 0$ at every point of $\Omega$.
4. (Strong maximum principle) Let $\Omega$ be connected and let $w : \Omega \to \mathbb{R}$ be twice continuously differentiable with $\operatorname{lap} w \ge 0$ on $\Omega$. If there is $x_0 \in \Omega$ with $w(x) \le w(x_0)$ for every $x \in \Omega$, then $w$ is constant. In particular, a harmonic function on $\Omega$ that attains a maximum or a minimum at a point of $\Omega$ is constant.
:::

## 직관

$v$를 온도라고 하면 $\operatorname{lap} v < 0$인 점은 열을 내놓는 점입니다. 둘레의 평균 온도가 그 점의 온도보다 낮으므로 열이 밖으로 흐릅니다. $\operatorname{lap} v \le 0$이라는 가정은 열을 빨아들이는 점이 없다는 뜻이고, (1)은 그것을 "둘레의 평균이 중심의 값을 넘지 않는다"로 적은 것입니다.

가장 낮은 온도가 안쪽의 점 $x_0$에서 나왔다고 해 봅시다. 둘레의 온도는 모두 $v(x_0)$ 이상인데 그 평균이 $v(x_0)$ 이하입니다. 그러면 둘레의 온도가 모두 $v(x_0)$일 수밖에 없습니다. 이렇게 얻은 공의 점마다 같은 논증을 되풀이하면 같은 온도가 이어진 곳 전체로 번집니다. 그래서 연결이라는 가정이 필요합니다.

[[maximum-principle-on-a-compact-set|콤팩트 집합의 최대 원리]]는 최솟값이 경계에서도 나온다고 말하고, 안에서 나올 때 무슨 일이 생기는지는 말하지 않습니다. (2)는 그 나머지를 채웁니다. 영역이 유계일 필요도 없고 경계에서의 값도 쓰지 않습니다.

## 증명

:::idea
평균 $m(\varepsilon)$의 도함수는 $\operatorname{lap} v$를 $0$ 이상인 무게로 적분한 것이므로 $0$ 이하입니다. 최소점에서는 $0$ 이상인 연속함수의 적분이 $0$ 이하가 되므로 그 함수가 $0$이고, 최소점의 집합이 열린집합이 됩니다.
:::

:::hint
[[weyl-lemma|바일의 보조정리]]의 (2)는 $m$의 도함수를 식으로 줍니다. 그 식에서 부호를 정하는 것은 무엇인가요?
:::

:::hint
$x$가 최소점일 때 $y$에서의 값이 $(v(y) - v(x))\varrho_R(x - y)$인 함수의 적분을 (1)로 누르세요.
:::

:::proof
**1의 증명.** [[weyl-lemma|바일의 보조정리]]의 (2)에 의해 $m$은 $(0, R]$에서 미분가능하고
$$
m'(\varepsilon) = \frac{1}{\varepsilon}\int_\Omega (\operatorname{lap} v)(y)\,\Psi_\varepsilon(x - y)\,dy
$$
이며, $\varepsilon \to 0$일 때 $m(\varepsilon) \to v(x)$이다. 그 항목의 (1)의 (i)에 의해 $\Psi_\varepsilon \ge 0$이므로 적분하는 함수는 $0$ 이하이고, [[integral-on-an-open-set|열린집합 위의 적분]]의 (4)의 (ii)에 의해 $m'(\varepsilon) \le 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 $m$은 단조감소이다.

$0 < \varepsilon \le R$이고 $0 < \eta < \varepsilon$이면 $m(\varepsilon) \le m(\eta)$이다. $v(x) < m(\varepsilon)$이라면 $0 < \eta < \varepsilon$인 모든 $\eta$에서 $m(\eta) - v(x) \ge m(\varepsilon) - v(x) > 0$이 되어, $\eta \to 0$일 때 $m(\eta) \to v(x)$라는 것과 어긋난다. 따라서 $m(\varepsilon) \le v(x)$이다.

**2의 증명.** $\beta = v(x_0)$, $Z = \{x \in \Omega : v(x) = \beta\}$로 두자. $x_0 \in Z$이므로 $Z$는 공집합이 아니다. $v$는 연속이므로 $Z$는 $\Omega$에서 닫힌집합이다.

$Z$가 열린집합임을 보이자. $x \in Z$이고 $R$는 $C(x, R) \subseteq \Omega$인 양수라 하자. $y \in \Omega$에서의 값이
$$
g(y) = (v(y) - \beta)\,\varrho_R(x - y)
$$
인 함수 $g$는 연속이고, $v \ge \beta$와 $\varrho_R \ge 0$에 의해 $0$ 이상이다. $\varrho_R$는 $C(0, R)$ 밖에서 $0$이다. 값이 $1$인 상수함수는 조화함수이므로 바일의 보조정리의 (4)에 의해 $\int_\Omega \varrho_R(x - y)\,dy = 1$이다. 그래서 $g$는 콤팩트 집합 $C(x, R)$ 밖에서 $0$인 연속함수이고, 열린집합 위의 적분의 (4)의 (ii)와 (1)에 의해
$$
\begin{aligned}
0 \le \int_\Omega g &= m(R) - \beta \\
&\le v(x) - \beta = 0
\end{aligned}
$$
이다. 따라서 $\int_\Omega g = 0$이고, 열린집합 위의 적분의 (7)의 (i)에 의해 $\Omega$의 모든 점에서 $g = 0$이다. $\lVert y - x \rVert < R$이면 [[smooth-bump-functions|매끄러운 범프 함수와 유한 단위분할]]의 (1)에 의해 $\varrho_R(x - y) > 0$이므로 $v(y) = \beta$이다. 곧 $x$를 중심으로 하고 반지름이 $R$인 열린 공이 $Z$에 포함된다.

$Z$는 $\Omega$의 공집합이 아닌 부분집합으로서 $\Omega$에서 열려 있고 닫혀 있다. $\Omega$가 연결이므로 [[connected-space|연결공간]]의 (1)에 의해 $Z = \Omega$이고, $v$는 값이 $\beta$인 상수함수이다.

**3의 증명.** 모든 점에서 $v > 0$인 것이 아니라 하자. 그러면 $v(x_0) = 0$인 $x_0 \in \Omega$가 있고, $\Omega$의 모든 점 $x$에서 $v(x_0) = 0 \le v(x)$이다. (2)에 의해 $v$는 상수함수이고 그 값은 $0$이다.

**4의 증명.** $v = -w$는 두 번 연속미분가능하고 이계 편도함수의 (3)에 의해 $\operatorname{lap} v = -\operatorname{lap} w \le 0$이며, 모든 $x$에서 $v(x_0) \le v(x)$이다. (2)에 의해 $v$는 상수함수이고 $w$도 그렇다. 조화함수 $h$는 $\operatorname{lap} h = 0$이므로 최솟값을 가지면 (2)를, 최댓값을 가지면 방금 보인 것을 $h$에 쓴다.
:::

## 예시와 반례

:::example[정사각형에서 변으로만 0 으로 가는 함수]
$\Omega = (0, \pi) \times (0, \pi) \subseteq \mathbb{R}^2$에서 $v(x) = \sin x_1 \sin x_2$로 둡니다. $\operatorname{lap} v = -2v$이고([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]) $\Omega$에서 $v > 0$이므로 $\operatorname{lap} v \le 0$입니다. $v$의 하한은 $0$이지만 $\Omega$의 어느 점에서도 그 값을 가지지 않습니다. (3)이 말하는 두 경우 가운데 둘째입니다.
:::

:::example[평균을 식으로 셀 수 있는 함수]
$\Omega = \mathbb{R}^n$에서 $v(x) = -\lVert x \rVert^2$으로 두면 $\operatorname{lap} v = -2n$입니다. $y = x - \varepsilon z$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (5))
$$
\begin{aligned}
m(\varepsilon) &= -\int_{\mathbb{R}^n} \lVert x - \varepsilon z \rVert^2 \varrho_1(z)\,dz \\
&= -\lVert x \rVert^2 - \mu\varepsilon^2, \\
\mu &= \int_{\mathbb{R}^n} \lVert z \rVert^2 \varrho_1(z)\,dz
\end{aligned}
$$
입니다. $\varrho_1(-z) = \varrho_1(z)$이므로 $\langle x, z \rangle$가 든 항의 적분은 $0$입니다. $\mu > 0$이므로 $m$은 $\varepsilon$이 커질수록 줄고, $\varepsilon \to 0$일 때 $v(x)$로 갑니다.
:::

:::counterexample[떨어진 두 공에서 한쪽만 0 인 함수]
$\Omega$가 중심이 $0$과 $3e_1$이고 반지름이 $1$인 두 열린 공의 합집합이고, $v$가 앞의 공에서 $0$, 뒤의 공에서 $1$이라 합니다. $v$는 두 번 연속미분가능하고 $\operatorname{lap} v = 0$이며 최솟값 $0$을 안에서 가집니다. 그러나 상수함수가 아니고, 어디서나 $0$인 것도 어디서나 양수인 것도 아닙니다. $\Omega$가 연결이 아니어서 (2)와 (3)의 결론이 나오지 않습니다.
:::

:::counterexample[라플라시안이 양수이면 안에서 최소일 수 있다]
$\mathbb{R}^n$에서 $v(x) = \lVert x \rVert^2$은 $0$ 이상이고 $0$에서만 $0$입니다. $\operatorname{lap} v = 2n > 0$이어서 (2)와 (3)의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[n = 1 이고 Ω 가 열린구간이면 (2)는 어떤 말이 되는가?]
$\operatorname{lap} v = v'' \le 0$인 함수는 오목함수입니다(부호를 바꾸어 [[convexity-by-derivatives|도함수로 보는 볼록]]을 쓴 것). 오목한 함수의 그래프는 현보다 아래로 내려가지 않으므로 안쪽에서 최소라면 양쪽 모두에서 그 값에 머물러야 합니다. (2)는 열린구간의 안쪽 점에서 최솟값을 가지는 오목한 함수(두 번 연속미분가능한 것)는 상수함수라는 말입니다.
:::

:::check[연결 열린집합 Ω 위에서 두 번 연속미분가능한 u ≥ 0 이 −lap u = λu 를 만족하고 λ ≥ 0 이면, u 가 한 점에서만 0 일 수 있는가?]
없습니다. $\operatorname{lap} u = -\lambda u \le 0$이므로 (3)을 쓸 수 있고, 한 점에서 $0$이면 $\Omega$의 모든 점에서 $0$입니다. 공집합이 아닌 열린집합은 한 점으로만 되어 있지 않으므로 "한 점에서만 $0$"일 수 없습니다.
:::
