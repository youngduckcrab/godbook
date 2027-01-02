---
title: 정칙화한 경험위험 최소화의 안정성
title_en: Stability of Regularized Risk Minimization
aliases: [정칙화한 경험위험 최소화, 정규화한 경험위험 최소화, regularized empirical risk minimization, regularized loss minimization]
kind: theorem
field: statistics
msc: ["68Q32", "68T05", "90C25"]
level: undergrad
summary: 볼록이고 립시츠인 손실의 경험위험에 노름의 제곱의 배수를 더해 최소화하면, 자료점 하나를 바꿀 때 최소점이 조금만 움직인다. 이 안정성에서 차원과 관계없는 위험의 한계를 얻고, 안정성의 상수를 더 줄일 수 없음을 보인다.
requires: [supervised-learning-problem, empirical-risk-minimization, uniform-stability, strongly-convex-function, convex-function, epigraph-and-closed-convex-function, minimizers-of-closed-convex-functions, lipschitz-map, linearity-of-expectation, norm-in-inner-product-space, standard-inner-product, finite-sum-of-reals, upper-bound-and-supremum]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "3.14절 안의 Example 12 (stability of linear predictors) (p.97)"
    checked: original
    note: "출처는 같은 정의에서 상수를 C₂²/(λn) 으로 적고 증명을 다른 문헌에 맡긴다. 표본의 길이가 1, λ 가 2 인 힌지 손실에서 이 상수는 1/2 이지만 실제의 차이는 1 이다. 그래서 여기서는 2C²/(λn) 으로 증명하고, 예시 '상수를 줄일 수 없는 경우'에서 이 계산을 적는다. 위험의 한계 (3)과 (4)는 이 안정성과 균등 안정성의 기댓값의 부등식을 합친 것이다. 반례 '벌을 더하지 않은 최소화'는 노름을 제한하지 않은 경험위험 최소화가 안정하지 않다는 출처 p.97 의 말과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$Z = X \times Y$, 자료분포 $\mu$, 손실함수 $\ell$과 위험 $\operatorname{risk}_\mu^{\ell}$, 표본, $\mathbb{E}_{\mu^n}$은 [[supervised-learning-problem|학습 문제와 위험]]의 것이고, 경험위험 $\operatorname{risk}_s^{\ell}$은 [[empirical-risk-minimization|경험위험과 경험위험 최소화]]의 것이다. [[convex-function|볼록]]과 [[minimizers-of-closed-convex-functions|최소점]]은 그 항목들의 것이다.

$d$와 $n$은 자연수이고 $W = \mathbb{R}^d$에 표준내적과 그 노름을 준다. $C$와 $\lambda$는 양수이다. 손실함수 $\ell : \mathbb{R}^d \times Z \to [0, \infty)$가 모든 $z \in Z$에서 다음을 만족한다고 하자.

- $w$에서의 값이 $\ell(w, z)$인 함수는 볼록이다.
- 모든 $w, w' \in \mathbb{R}^d$에서 $|\ell(w, z) - \ell(w', z)| \le C \lVert w - w' \rVert$이다.

$s \in Z^n$과 $w \in \mathbb{R}^d$에 대하여
$$
J_s(w) = \operatorname{risk}_s^{\ell}(w) + \frac{\lambda}{2} \lVert w \rVert^2
$$
이라 하자. 다음이 성립한다.

1. (최소점) 모든 $s \in Z^n$에서 $J_s$의 최소점이 정확히 하나 있다. 이것을 $w_s$로 쓴다.
2. (안정성) $s, s' \in Z^n$이 한 자리 말고는 모두 같으면
   $$
   \lVert w_s - w_{s'} \rVert \le \frac{2C}{\lambda n}
   $$
   이고, 모든 $z \in Z$에서
   $$
   |\ell(w_s, z) - \ell(w_{s'}, z)| \le \frac{2C^2}{\lambda n}
   $$
   이다.
3. (위험의 기댓값) $\{\ell(0, z) : z \in Z\}$가 위로 유계라 하자. 그러면 모든 $w \in \mathbb{R}^d$에서 $\operatorname{risk}_\mu^{\ell}(w) < \infty$이고, 모든 자료분포 $\mu$와 모든 $u \in \mathbb{R}^d$에서
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w_s)\bigr) \\
   &\quad \le \operatorname{risk}_\mu^{\ell}(u) + \frac{\lambda}{2} \lVert u \rVert^2 + \frac{2C^2}{\lambda n}
   \end{aligned}
   $$
   이다.
4. ($\lambda$를 고른 경우) (3)에서 $B$가 양수이고 $\lambda = \frac{2C}{B\sqrt{n}}$이면
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w_s)\bigr) \\
   &\quad \le \inf_{\lVert u \rVert \le B} \operatorname{risk}_\mu^{\ell}(u) + \frac{2BC}{\sqrt{n}}
   \end{aligned}
   $$
   이다.
:::

:::english
$Z = X \times Y$, data distributions $\mu$, loss functions $\ell$ and risks $\operatorname{risk}_\mu^{\ell}$, samples and $\mathbb{E}_{\mu^n}$ are as in the entry on the supervised learning problem, and the empirical risk $\operatorname{risk}_s^{\ell}$ is as in the entry on empirical risk minimization. Convex functions and minimum points are as in the entries on them.

$d$ and $n$ are natural numbers, and $W = \mathbb{R}^d$ carries the standard inner product and its norm. $C$ and $\lambda$ are positive. Let the loss function $\ell : \mathbb{R}^d \times Z \to [0, \infty)$ satisfy the following for every $z \in Z$.

- The function whose value at $w$ is $\ell(w, z)$ is convex.
- $|\ell(w, z) - \ell(w', z)| \le C \lVert w - w' \rVert$ for all $w, w' \in \mathbb{R}^d$.

For $s \in Z^n$ and $w \in \mathbb{R}^d$ put
$$
J_s(w) = \operatorname{risk}_s^{\ell}(w) + \frac{\lambda}{2} \lVert w \rVert^2.
$$
The following hold.

1. (Minimum point) For every $s \in Z^n$, $J_s$ has exactly one minimum point. It is written $w_s$.
2. (Stability) If $s, s' \in Z^n$ agree except at one place, then
   $$
   \lVert w_s - w_{s'} \rVert \le \frac{2C}{\lambda n},
   $$
   and for all $z \in Z$
   $$
   |\ell(w_s, z) - \ell(w_{s'}, z)| \le \frac{2C^2}{\lambda n}.
   $$
3. (Expected risk) Suppose that $\{\ell(0, z) : z \in Z\}$ is bounded above. Then $\operatorname{risk}_\mu^{\ell}(w) < \infty$ for all $w \in \mathbb{R}^d$, and for every data distribution $\mu$ and every $u \in \mathbb{R}^d$
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w_s)\bigr) \\
   &\quad \le \operatorname{risk}_\mu^{\ell}(u) + \frac{\lambda}{2} \lVert u \rVert^2 + \frac{2C^2}{\lambda n}.
   \end{aligned}
   $$
4. (With $\lambda$ chosen) If in (3) $B$ is positive and $\lambda = \frac{2C}{B\sqrt{n}}$, then
   $$
   \begin{aligned}
   &\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w_s)\bigr) \\
   &\quad \le \inf_{\lVert u \rVert \le B} \operatorname{risk}_\mu^{\ell}(u) + \frac{2BC}{\sqrt{n}}.
   \end{aligned}
   $$
:::

## 직관

볼록함수의 바닥이 평평하면 함수를 조금만 바꾸어도 최소점이 멀리 달아날 수 있습니다. 노름의 제곱을 더하면 바닥이 그릇처럼 휘어, 최소점에서 벗어날 때마다 값이 거리의 제곱만큼 올라갑니다. 자료점 하나가 바뀔 때 목적함수의 변화는 거리의 상수배를 $n$으로 나눈 만큼이므로, 제곱이 이기는 곳은 $\frac{1}{\lambda n}$ 크기의 거리 안뿐입니다.

$\lambda$는 두 방향으로 작용합니다. 크게 하면 안정해져서 표본에서의 성적을 믿을 수 있지만, 원점 쪽으로 끌려가 좋은 $u$를 놓칩니다. (3)의 두 항이 이 두 효과이고, (4)는 둘이 같아지도록 $\lambda$를 고른 것입니다.

(4)의 한계에는 차원 $d$가 나오지 않습니다. 좌표가 아무리 많아도 길이가 $B$ 이하인 벡터와 견줄 때의 손해는 $B$, $C$, $n$만으로 묶입니다.

## 증명

:::idea
$J_s$와 $J_{s'}$은 모두 $\lambda$-강볼록이다. 각 함수의 성장 부등식을 상대의 최소점에서 써서 더하면 왼쪽은 거리의 제곱, 오른쪽은 바뀐 자료점 하나의 손실의 차이만 남는다.
:::

:::hint
$J_s(w_{s'}) - J_s(w_s)$와 $J_{s'}(w_s) - J_{s'}(w_{s'})$을 더하면 어떤 항이 지워지는가?
:::

:::hint
(3)에서는 $J_s(w_s) \le J_s(u)$의 기댓값을 취하라.
:::

:::proof
**(1).** 볼록함수의 평균은 볼록이므로 $\operatorname{risk}_s^{\ell}$은 볼록이고(볼록함수의 (2)), [[strongly-convex-function|강볼록 함수]]의 (1)에 의해 $J_s$는 $\lambda$-강볼록이다. 가정에 의해 $\operatorname{risk}_s^{\ell}$은 $C$-립시츠이므로 연속이고([[lipschitz-map|거리공간 사이의 립시츠 사상]]의 (3)), $J_s$도 연속이다. [[epigraph-and-closed-convex-function|에피그래프와 닫힌 볼록함수]]의 (4)의 (i)에 의해 $J_s$의 에피그래프는 닫힌집합이므로, 강볼록 함수의 (4)의 (ii)에 의해 최소점이 정확히 하나 있다.

**(2).** $s$와 $s'$이 $i$번째 자리 말고는 같다고 하고, $i$번째 자료점을 각각 $z_i$, $z_i'$이라 하자. $w = w_s$, $w' = w_{s'}$으로 쓴다. 강볼록 함수의 (4)의 (i)에 의해
$$
\begin{aligned}
&J_s(w') - J_s(w) \ge \frac{\lambda}{2} \lVert w - w' \rVert^2, \\
&J_{s'}(w) - J_{s'}(w') \ge \frac{\lambda}{2} \lVert w - w' \rVert^2
\end{aligned}
$$
이다. 더하면 노름의 제곱의 항과 $i$번째가 아닌 자료점의 항이 모두 지워지고
$$
\begin{aligned}
&\lambda \lVert w - w' \rVert^2 \\
&\quad \le \frac{1}{n} \bigl(\ell(w', z_i) - \ell(w, z_i)\bigr) \\
&\qquad + \frac{1}{n} \bigl(\ell(w, z_i') - \ell(w', z_i')\bigr) \\
&\quad \le \frac{2C}{n} \lVert w - w' \rVert
\end{aligned}
$$
이다. $w = w'$이면 (2)는 분명하고, $w \ne w'$이면 $\lVert w - w' \rVert$로 나누어 첫 부등식을 얻는다. 둘째 부등식은 $\ell(\cdot, z)$가 $C$-립시츠인 데서 나온다.

**(3).** $M_0$을 모든 $z$에서 $\ell(0, z) \le M_0$인 실수라 하자. $\ell(w, z) \le M_0 + C \lVert w \rVert$이므로 위험은 유한하다. $\frac{\lambda}{2} \lVert w_s \rVert^2 \le J_s(w_s) \le J_s(0) \le M_0$이므로 $R = \sqrt{2M_0/\lambda}$로 두면 모든 $s$에서 $\lVert w_s \rVert \le R$이다. $W_0 = \{w \in \mathbb{R}^d : \lVert w \rVert \le R\}$에서 손실은 $M_0 + CR$ 이하이다. $s$를 $w_s$로 보내는 함수 $Z^n \to W_0$는 (2)에 의해 $\beta = \frac{2C^2}{\lambda n}$으로 균등 안정하므로, [[uniform-stability|균등 안정성과 일반화]]의 (1)에 의해(거기의 $M$은 $M_0 + CR + 1$로 둔다)
$$
\begin{aligned}
&\mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_\mu^{\ell}(w_s)\bigr) \\
&\quad \le \mathbb{E}_{\mu^n}\bigl(\operatorname{risk}_s^{\ell}(w_s)\bigr) + \beta
\end{aligned}
$$
이다. 모든 $s$에서 $\operatorname{risk}_s^{\ell}(w_s) \le J_s(w_s) \le J_s(u)$이고, 경험위험과 경험위험 최소화의 (2)에 의해 $J_s(u)$의 기댓값은 $\operatorname{risk}_\mu^{\ell}(u) + \frac{\lambda}{2} \lVert u \rVert^2$이다.

**(4).** $\lVert u \rVert \le B$이면 $\frac{\lambda}{2} \lVert u \rVert^2 \le \frac{\lambda B^2}{2} = \frac{BC}{\sqrt{n}}$이고 $\frac{2C^2}{\lambda n} = \frac{BC}{\sqrt{n}}$이다. (3)에서 $u$에 걸쳐 하한을 잡는다.
:::

## 예시와 반례

:::example[길이가 1 이하인 입력과 힌지 손실]
$X = \{x \in \mathbb{R}^d : \lVert x \rVert \le 1\}$, $Y = \{-1, 1\}$이고 $\ell(w, (x, y)) = \max\{1 - y \langle w, x \rangle,\ 0\}$이라 합시다. 볼록이고, $|\langle w - w', x \rangle| \le \lVert w - w' \rVert$이므로 $C = 1$로 립시츠이며, $\ell(0, z) = 1$입니다. $B = 10$이고 $n = 10000$이면 $\lambda = 0.002$이고, (4)에 의해 위험의 기댓값은 길이가 $10$ 이하인 벡터의 위험의 하한보다 $0.2$ 넘게 크지 않습니다. 부호가 틀리면 이 손실은 $1$ 이상이므로, 부호로 분류할 때 틀릴 확률도 이 위험 이하입니다.
:::

:::example[상수를 줄일 수 없는 경우]
앞의 예에서 $d = 1$, $n = 1$, $\lambda = 2$라 합시다. 표본이 $(1, 1)$이면 $J_s(w) = \max\{1 - w, 0\} + w^2$이고 최소점은 $\frac{1}{2}$입니다. 표본이 $(1, -1)$이면 최소점은 $-\frac{1}{2}$입니다. 자료점 $(1, 1)$에서 두 손실은 $\frac{1}{2}$과 $\frac{3}{2}$이므로 차이는 $1$이고, (2)의 오른쪽 $\frac{2C^2}{\lambda n}$도 $1$입니다. 따라서 (2)의 상수 $2$를 더 작은 수로 바꾼 진술은 거짓입니다.
:::

:::counterexample[벌을 더하지 않은 최소화]
$X$가 점 하나이고 $Y = [0, 1]$, $W = \mathbb{R}$, $\ell(w, (x, y)) = |w - y|$라 합시다. 볼록이고 $C = 1$로 립시츠입니다. $n = 2k + 1$이고 라벨 가운데 $k + 1$개가 $0$, $k$개가 $1$이면 경험위험은 $w = 0$에서만 가장 작습니다. 라벨 $0$ 하나를 $1$로 바꾸면 $w = 1$에서만 가장 작습니다. 표본이 아무리 길어도 자료점 하나가 최소점을 $1$만큼 옮기고, 라벨이 $0$인 자료점에서의 손실도 $1$만큼 변합니다. $\lambda > 0$을 빼면 (2)와 같은 한계는 없습니다.
:::

## 확인 질문

:::check[(4)에서 표본을 네 배로 늘리면 손해의 한계와 $\lambda$는 어떻게 바뀌는가?]
둘 다 절반이 됩니다. $\frac{2BC}{\sqrt{n}}$과 $\frac{2C}{B\sqrt{n}}$이 모두 $\sqrt{n}$에 반비례하기 때문입니다. 자료가 많아지면 원점으로 끄는 힘을 줄여도 됩니다.
:::

:::check[손실이 모든 $w$와 $z$에서 상수이면 $w_s$는 무엇이고 (2)는 무엇을 말하는가?]
$J_s$는 상수에 $\frac{\lambda}{2} \lVert w \rVert^2$을 더한 것이므로 $w_s = 0$입니다. 모든 $C > 0$으로 립시츠이므로 (2)의 오른쪽을 얼마든지 작게 할 수 있고, 실제의 차이는 $0$입니다.
:::
