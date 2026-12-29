---
title: 바이어슈트라스 초과함수
title_en: The Weierstrass Excess Function
aliases: [초과함수, 바이어슈트라스 E 함수, Weierstrass E-function, Weierstrass function, excess function]
kind: definition
field: calculus-of-variations
msc: ["49K05"]
level: undergrad
summary: 라그랑지언을 기울기 변수의 함수로 보고 한 점의 접선에서 얼마나 떨어져 있는지를 재는 초과함수를 정의한다. 이계 편도함수와 볼록성으로 부호를 가리고, 끝점의 값만으로 정해지는 항을 더해도 변하지 않음을 증명한다.
requires: [variational-functional, open-set-in-metric-space, interval, partial-derivative, continuously-differentiable-map, second-partial-derivatives, convex-function, convexity-by-derivatives, taylor-theorem]
sources:
  - ref: mardanov-melikov-malik-sufficient-conditions
    loc: "식 (1.7), (1.8) (p.3)"
    checked: original
    note: "정의의 근거이다. 출처는 미지함수가 여럿인 경우를 쓰고, 둘째 점을 첫째 점과의 차로 적은 꼴도 함께 쓴다. 이 항목은 미지함수가 하나인 경우만 다루고 두 점을 그대로 적는다. 출처의 라그랑지언은 모든 점에서 정해지지만 여기서는 열린집합 위에서 정해진다."
  - ref: botelho-central-fields
    loc: "§2, 식 (6) (p.5), 식 (7) (p.6)"
    checked: original
    note: "정의를 견주었다. 출처는 라그랑지언이 기울기 변수에 대해 볼록하면 초과함수가 0 이상이라는 것을 쓴다. 이것이 (3)의 한 방향이다."
  - ref: ferguson-history-of-calculus-of-variations
    loc: "Weierstrass 절 (p.20)"
    checked: original
    note: "역사와 맥락의 근거이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
라그랑지언과 그 정의역, 기울기 변수, 편도함수 $L_p$, $L_{pp}$는 [[variational-functional|변분 문제와 범함수]]의 것이다. $\Omega$는 $\mathbb{R}^3$의 공집합이 아닌 [[open-set-in-metric-space|열린집합]]이고 $L$은 $\Omega$ 위의 라그랑지언이다. $(x, y) \in \mathbb{R}^2$에 대하여 $\Omega_{x,y} = \{p \in \mathbb{R} : (x, y, p) \in \Omega\}$로 쓴다.

**초과함수.** $(x, y) \in \mathbb{R}^2$이고 $p$, $q \in \Omega_{x,y}$일 때
$$
\begin{aligned}
&\mathcal{E}_L(x, y, p, q) \\
&\quad = L(x, y, q) - L(x, y, p) \\
&\qquad - (q - p)\,L_p(x, y, p)
\end{aligned}
$$
로 정한 함수 $\mathcal{E}_L$을 $L$의 **바이어슈트라스 초과함수**(Weierstrass excess function), 줄여서 **초과함수**라 한다. 정의역은 $(x, y, p)$와 $(x, y, q)$가 모두 $\Omega$에 드는 $(x, y, p, q) \in \mathbb{R}^4$ 전체이다.

다음이 성립한다. $(x, y) \in \mathbb{R}^2$이고 $p$, $q \in \Omega_{x,y}$이다.

1. (기본 성질) $\mathcal{E}_L$의 정의역은 $\mathbb{R}^4$의 열린집합이고 $\mathcal{E}_L$은 연속이다. $\mathcal{E}_L(x, y, p, p) = 0$이고, 넷째 변수에 대한 [[partial-derivative|편도함수]]의 $(x, y, p, q)$에서의 값은 $L_p(x, y, q) - L_p(x, y, p)$이다. 또
   $$
   \begin{aligned}
   &\mathcal{E}_L(x, y, p, q) + \mathcal{E}_L(x, y, q, p) \\
   &\quad = (q - p) \\
   &\qquad \cdot\bigl(L_p(x, y, q) - L_p(x, y, p)\bigr)
   \end{aligned}
   $$
   이다.
2. (이계 편도함수) $L$이 [[second-partial-derivatives|두 번 연속미분가능]]하고 $p \ne q$이며 $p$와 $q$를 끝점으로 하는 닫힌구간이 $\Omega_{x,y}$에 포함되면, $p$와 $q$ 사이에 실수 $r$가 있어
   $$
   \begin{aligned}
   &\mathcal{E}_L(x, y, p, q) \\
   &\quad = \tfrac{1}{2}(q - p)^2 L_{pp}(x, y, r)
   \end{aligned}
   $$
   이다. $r$는 $p$와도 $q$와도 다르다.
3. (볼록성) $\Omega_{x,y}$가 [[interval|구간]]이라 하자. $p$의 함수 $L(x, y, p)$가 $\Omega_{x,y}$에서 [[convex-function|볼록]]인 것은 정확히 모든 $p$, $q \in \Omega_{x,y}$에서 $\mathcal{E}_L(x, y, p, q) \ge 0$일 때이다. 순볼록인 것은 정확히 $p \ne q$인 모든 $p$, $q \in \Omega_{x,y}$에서 $\mathcal{E}_L(x, y, p, q) > 0$일 때이다.
4. (기울기 변수에 대한 일차식을 더하기) $G$가 $\mathbb{R}^2$의 열린집합이고 $\alpha$, $\beta : G \to \mathbb{R}$가 [[continuously-differentiable-map|연속미분가능]]하며, 모든 $(x, u, q) \in \Omega$에서 $(x, u) \in G$라 하자. $M(x, u, q) = L(x, u, q) + \alpha(x, u) + \beta(x, u)\,q$는 $\Omega$ 위의 라그랑지언이고 $\mathcal{E}_M = \mathcal{E}_L$이다.
5. ($p$ 가까이에서의 부호) $L$이 두 번 연속미분가능하고, 실수 $\delta > 0$이 있어 $|q - p| < \delta$인 모든 $q \in \Omega_{x,y}$에서 $\mathcal{E}_L(x, y, p, q) \ge 0$이면 $L_{pp}(x, y, p) \ge 0$이다.
:::

:::english
Let $L$ be a Lagrangian on an open set $\Omega\subseteq\mathbb{R}^3$ and write $\Omega_{x,y}=\{p:(x,y,p)\in\Omega\}$. For $p,q\in\Omega_{x,y}$ the **Weierstrass excess function** of $L$ is $\mathcal{E}_L(x,y,p,q)=L(x,y,q)-L(x,y,p)-(q-p)L_p(x,y,p)$. (1) Its domain is open in $\mathbb{R}^4$, it is continuous, $\mathcal{E}_L(x,y,p,p)=0$, its partial derivative in the fourth variable is $L_p(x,y,q)-L_p(x,y,p)$, and $\mathcal{E}_L(x,y,p,q)+\mathcal{E}_L(x,y,q,p)=(q-p)(L_p(x,y,q)-L_p(x,y,p))$. (2) If $L$ is twice continuously differentiable, $p\ne q$, and the closed interval between $p$ and $q$ lies in $\Omega_{x,y}$, then $\mathcal{E}_L(x,y,p,q)=\frac12(q-p)^2L_{pp}(x,y,r)$ for some $r$ strictly between $p$ and $q$. (3) If $\Omega_{x,y}$ is an interval, $L(x,y,\cdot)$ is convex there if and only if $\mathcal{E}_L(x,y,p,q)\ge0$ for all $p,q\in\Omega_{x,y}$, and strictly convex if and only if $\mathcal{E}_L(x,y,p,q)>0$ whenever $p\ne q$. (4) Adding $\alpha(x,u)+\beta(x,u)q$ to $L$, with $\alpha,\beta$ continuously differentiable on an open set containing every $(x,u)$ with $(x,u,q)\in\Omega$, gives a Lagrangian with the same excess function. (5) If $L$ is twice continuously differentiable and $\mathcal{E}_L(x,y,p,q)\ge0$ for all $q\in\Omega_{x,y}$ near $p$, then $L_{pp}(x,y,p)\ge0$.
:::

## 직관

점 $(x, y)$를 고정하고 기울기 $p$만 움직이면 $L(x, y, p)$는 한 변수 함수입니다. 그 그래프의 $p$에서 접선을 그으면 $q$에서의 접선의 높이는 $L(x, y, p) + (q - p)L_p(x, y, p)$입니다. 초과함수는 $q$에서 그래프가 이 접선보다 얼마나 위에 있는지를 잰 수입니다. 음수이면 그래프가 접선 아래에 있습니다.

변분 문제에서는 기울기가 $p$인 곡선의 한 도막을 기울기 $q$인 도막으로 바꾸어 볼 때 이 수가 나타납니다. 도막 하나를 바꾸면 그 자리의 적분은 $L(x, y, q) - L(x, y, p)$의 비율로 변하고, 어긋난 높이를 뒤에서 되돌리는 데 $(q - p)L_p(x, y, p)$만큼의 값이 더 듭니다. 둘을 합친 것이 초과함수입니다.

이계 편도함수 $L_{pp}(x, y, p)$는 $p$ 바로 옆만 봅니다. 초과함수는 $p$에서 멀리 떨어진 $q$까지 봅니다. 그래서 $L_{pp}(x, y, p) > 0$인데도 어떤 $q$에서는 초과함수가 음수일 수 있습니다.

## 성질의 증명

:::proof
**(1).** 정의역은 $(x, y, p, q)$를 $(x, y, p)$로 보내는 연속함수와 $(x, y, q)$로 보내는 연속함수에 의한 $\Omega$의 역상의 교집합이므로 열린집합이다. $L$은 연속미분가능하므로 $L$과 $L_p$는 연속이고, $\mathcal{E}_L$은 이들과 $q - p$의 합과 곱으로 얻으므로 연속이다. $q = p$를 넣으면 $0$이다. $x$, $y$, $p$를 고정하고 $q$로 미분하면 $L_p(x, y, q) - L_p(x, y, p)$이다. 두 초과함수를 더하면 $L$의 값은 모두 지워지고
$$
\begin{aligned}
&-(q - p)L_p(x, y, p) \\
&\quad - (p - q)L_p(x, y, q)
\end{aligned}
$$
가 남는다.

**(2).** $\Omega_{x,y}$는 $\mathbb{R}$의 열린집합이므로 $p$와 $q$ 사이의 닫힌구간을 포함하고 $\Omega_{x,y}$에 포함되는 열린구간 $I$가 있다. $I$에서 $f(t) = L(x, y, t)$는 두 번 미분가능하고 $f' = L_p(x, y, \cdot)$, $f'' = L_{pp}(x, y, \cdot)$이다. [[taylor-theorem|테일러 정리]]의 (3)을 $n = 1$로 쓰면 $p$와 $q$ 사이의 $r$가 있어 $f(q) = f(p) + f'(p)(q - p) + \tfrac{1}{2}f''(r)(q - p)^2$이다.

**(3).** $f(t) = L(x, y, t)$는 구간 $\Omega_{x,y}$에서 미분가능하고 $\mathcal{E}_L(x, y, p, q) = f(q) - \bigl(f(p) + f'(p)(q - p)\bigr)$이다. 따라서 두 문장은 [[convexity-by-derivatives|도함수와 볼록성]]의 (2)의 (가)와 (다), (3)의 (가)와 (다)가 같다는 것이다.

**(4).** $M$은 연속미분가능한 함수의 합과 곱이므로 $\Omega$ 위의 라그랑지언이고 $M_p = L_p + \beta$이다. $\mathcal{E}_M(x, y, p, q)$에서 $\alpha(x, y)$는 지워지고, $\beta(x, y)$의 항은 $\beta(x, y)q - \beta(x, y)p - (q - p)\beta(x, y) = 0$이다.

**(5).** $L_{pp}(x, y, p) < 0$이라 하자. $L_{pp}$는 연속이고 $\Omega_{x,y}$는 열린집합이므로, $0 < \varepsilon < \delta$인 $\varepsilon$이 있어 $|r - p| \le \varepsilon$이면 $r \in \Omega_{x,y}$이고 $L_{pp}(x, y, r) < 0$이다. $q = p + \varepsilon$이면 (2)에 의해 $\mathcal{E}_L(x, y, p, q) < 0$이고, $|q - p| < \delta$이므로 가정에 어긋난다.
:::

## 예시와 반례

:::example[$L = \tfrac{1}{2}p^2$]
$\tfrac{1}{2}q^2 - \tfrac{1}{2}p^2 - (q - p)p = \tfrac{1}{2}(q - p)^2$입니다. $L_{pp} = 1$이므로 (2)와 맞습니다. (4)에 의해 $L = \tfrac{1}{2}p^2 - V(y)$의 초과함수도 같습니다($V$는 연속미분가능한 함수).
:::

:::example[길이의 라그랑지언]
$L = \sqrt{1 + p^2}$이면
$$
\begin{aligned}
&\mathcal{E}_L(x, y, p, q) \\
&\quad = \sqrt{1 + q^2} - \frac{1 + pq}{\sqrt{1 + p^2}}
\end{aligned}
$$
입니다. 두 벡터 $(1, p)$와 $(1, q)$ 사이의 각의 크기를 $\omega$라 하면 이것은 $\sqrt{1 + q^2}\,(1 - \cos\omega)$입니다. 두 방향이 다를수록 커지고, $p = q$일 때만 $0$입니다.
:::

:::example[볼록하지 않은 사차식]
$L = \tfrac{1}{4}(p^2 - 1)^2$이면
$$
\begin{aligned}
&\mathcal{E}_L(x, y, p, q) \\
&\ = \tfrac{1}{4}(q - p)^2(q^2 + 2pq + 3p^2 - 2)
\end{aligned}
$$
입니다. $p = 1$이면 $\tfrac{1}{4}(q - 1)^2(q + 1)^2$이므로 모든 $q$에서 $0$ 이상이고, $q = -1$에서는 $q \ne p$인데도 $0$입니다. $p = 1$에서 그은 접선이 $q = -1$에서도 그래프에 닿기 때문입니다.
:::

:::counterexample[$L_{pp}(p) > 0$이어도 음수일 수 있다]
$L = p^2 + p^3$이면 $L_{pp} = 2 + 6p$이므로 $p = 0$에서 $L_{pp} = 2 > 0$입니다. 그러나 $\mathcal{E}_L(x, y, 0, q) = q^2 + q^3 = q^2(1 + q)$는 $q < -1$에서 음수입니다. $L_{pp}$가 $q < -\tfrac{1}{3}$에서 음수이므로 (2)의 $r$가 그런 곳에 놓일 수 있습니다.
:::

## 역사와 맥락

출처로 삼은 역사 글에 따르면 바이어슈트라스는 1870년대부터 변분법을 크게 고쳐 세웠습니다. 그 글은 완전히 옳은 최소의 충분조건을 처음으로 얻은 것을 가장 눈에 띄는 업적으로 꼽고, 그것을 위해 극값곡선의 장과 이 함수가 만들어졌다고 적습니다. 이 함수는 바이어슈트라스의 $E$ 함수라고도 불립니다.

## 확인 질문

:::check[$L$이 $p$에 무관하거나 $p$에 대한 일차식이면 초과함수는 무엇인가?]
상수함수 $0$입니다. $L = \alpha(x, y) + \beta(x, y)p$이면 그래프가 직선이므로 접선과 겹칩니다. (4)에서 처음의 $L$을 $0$으로 둔 것과 같습니다.
:::

:::check[$\mathcal{E}_L(x, y, p, q) = \mathcal{E}_L(x, y, q, p)$가 늘 성립하는가?]
아닙니다. $L = p^3$이면 $\mathcal{E}_L(x, y, p, q) = (q - p)^2(2p + q)$이고, $p = 0$, $q = 1$에서는 $1$이지만 $p = 1$, $q = 0$에서는 $2$입니다. (1)의 식대로 둘의 합은 $(q - p)(3q^2 - 3p^2) = 3$입니다.
:::
