---
title: 호프–랙스 공식
title_en: The Hopf–Lax Formula
aliases: [호프-랙스 공식, 호프–락스 공식, 랙스–올레이닉 반군, 초선형 해밀토니안, Hopf-Lax formula, Hopf-Lax semigroup, inf-convolution solution of the Hamilton-Jacobi equation]
kind: theorem
field: partial-differential-equations
msc: ["35F21", "35F25", "49L10"]
level: grad
summary: 볼록하고 일차함수보다 빨리 자라는 해밀토니안과 립시츠 초깃값에 대하여, 한 점에서 출발해 곧게 가는 비용과 출발점의 초깃값을 더한 것의 최솟값으로 함수를 정한다. 이 함수는 립시츠이고 반군 성질을 가지며, 미분가능한 점마다 해밀턴–야코비 방정식을 만족하고, 매끄러운 해가 있으면 그것과 같다.
requires: [smooth-solutions-of-the-hamilton-jacobi-equation, rn-identifications-and-concatenation, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, euclidean-metric-on-rn, convex-function, convex-conjugate, fenchel-moreau-theorem, epigraph-and-closed-convex-function, convex-functions-are-locally-lipschitz, lipschitz-map, heine-borel-in-rn, extreme-value-theorem-for-compact-spaces, first-order-optimality-and-normal-cone, total-derivative, chain-rule-along-a-curve, mean-value-theorem]
proof: full
sources:
  - ref: caginalp-minimization-solutions
    loc: "3절, Lemma 3.2, 3.3 (p.9), Lemma 3.4 (p.9–11), Lemma 3.5 (p.11), Lemma 3.6 (p.12), Theorem 3.7 (p.12–13), Theorem 3.8 (p.14)"
    checked: original
    note: "출처는 1차원이고 볼록 쌍대가 유한한 구간에서만 유한한 경우까지 다룬다. 최소점이 있다는 것, 위치에 대한 립시츠, 반군 성질, 초깃값과의 거리, 시각에 대한 립시츠, 미분가능한 점에서 방정식을 만족한다는 것이 차례로 있고, 반군 성질을 볼록성과 중간점으로 보이는 것도 같다. 이 항목은 ℝⁿ 에서 해밀토니안이 초선형이라고 가정하고 상수를 해밀토니안의 최댓값으로 적었다. Lemma 3.6 은 라데마허의 정리로 거의 모든 점의 미분가능성까지 말하고 Theorem 3.8 은 이것들을 모아 거의 모든 점에서 방정식을 푼다고 적지만, 이 항목은 미분가능한 점이 거의 모든 점이라는 것은 말하지 않는다."
  - ref: bernard-lax-oleinik-semigroup
    loc: "4절의 연산자와 반군 성질 (p.16), Lemma 17 (p.17), Proposition 18 과 증명 (p.18), Property 19 (p.18–19)"
    checked: original
    note: "시각과 위치에도 기대는 해밀토니안에서 작용의 최솟값으로 같은 연산자를 정하고, C¹ 해가 있으면 연산자의 값이 그것과 같다는 것을 보인다. Lemma 17 은 초깃값이 큰 거리에서 립시츠일 때 그 함수가 국소 립시츠이고 미분가능한 모든 점에서 방정식을 만족한다는 것으로 (4), (5)의 (i)에 해당한다. Property 19 의 목록에는 반군 성질과 단조가 있고, 이것은 (3)의 (i)과 (6)에서 c = 0 인 경우이다. (7)의 증명에서 한쪽 부등식을 곡선 위의 미분으로 얻는 것이 같다."
  - ref: bec-khanin-burgers-turbulence
    loc: "2.1절, 식 (2.5) (p.4), (2.9) (p.5), 3.1절 앞의 식 (3.2) (p.8)"
    checked: original
    note: "여러 차원의 버거스 방정식에서 속도 퍼텐셜을 작용의 하한으로 적고, 바깥 힘이 없으면 초기 퍼텐셜에서 거리의 제곱을 2t 로 나눈 것을 뺀 값의 최댓값이 된다고 적는다. 퍼텐셜의 부호를 바꾸면 예시 '이차 해밀토니안'의 식이다. 최댓값이 여러 곳에서 이루어지는 점이 해의 특이점이라는 설명은 확인 질문에서 (5)의 (ii)를 뒤집어 쓴 것과 견줄 수 있다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$은 자연수이다. $E_T$, $G_T$, $\partial_t$, $\operatorname{grad}_x$, 점 $(x, t)$, 해밀토니안과 매끄러운 해는 [[smooth-solutions-of-the-hamilton-jacobi-equation|해밀턴–야코비 방정식의 매끄러운 해]]의 것이다. $\mathbb{R}^n$의 [[convex-function|볼록함수]]와 [[lipschitz-map|립시츠 사상]]은 각 항목의 것이고, 별은 [[convex-conjugate|켤레함수]]의 것이다.

**초선형.** 함수 $f : \mathbb{R}^n \to \mathbb{R}$가 **초선형**이라는 것은 $0$ 이상인 모든 실수 $R$에 대하여 실수 $\rho$가 있어, $\lVert p \rVert \ge \rho$인 모든 $p$에서 $f(p) \ge R\lVert p \rVert$라는 것이다.

$H : \mathbb{R}^n \to \mathbb{R}$는 볼록이고 초선형이며, $G$는 $0$ 이상인 실수, $g : \mathbb{R}^n \to \mathbb{R}$는 $G$-립시츠이다. 아래 (1)에 의해 $H$의 켤레함수는 $\mathbb{R}^n$ 전체에서 정의된다. 이것을 이 항목에서 $\mathsf{L} = H^{\star}$로 쓴다. $R \ge 0$일 때 $M_R = \max\,\{H(p) : \lVert p \rVert \le R\}$로 둔다.

**호프–랙스 공식.** 아래 (2)에 의해 최솟값이 있으므로, $w : E_\infty \to \mathbb{R}$를 $w(x, 0) = g(x)$와 $t > 0$에서
$$
w(x, t) = \min_{y \in \mathbb{R}^n} \Bigl\{t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + g(y)\Bigr\}
$$
로 정한다. 이 식을 **호프–랙스 공식**이라 하고, 최솟값을 이루는 $y$를 $(x, t)$의 **최소점**이라 한다.

다음이 성립한다.

1. (쌍대 함수)
   - (i) 모든 $q$에서 $\{\langle p, q \rangle - H(p) : p \in \mathbb{R}^n\}$은 최댓값을 갖고, $\mathsf{L}(q)$는 그 최댓값이다. $\mathsf{L} : \mathbb{R}^n \to \mathbb{R}$는 볼록이고 연속이며 초선형이다.
   - (ii) 모든 $R \ge 0$과 $q$에서 $\mathsf{L}(q) \ge R\lVert q \rVert - M_R$이다.
   - (iii) 모든 $p$에서 $H(p)$는 $\{\langle p, q \rangle - \mathsf{L}(q) : q \in \mathbb{R}^n\}$의 최댓값이다.
2. (최소점) $C = \mathsf{L}(0) + M_{G+1}$은 $0$ 이상이다. $t > 0$이면 $(x, t)$의 최소점이 있고, 모든 최소점 $y$는 $\lVert x - y \rVert \le Ct$를 만족한다.
3. (반군 성질) $0 \le s < t$라 하자.
   - (i) 모든 $x$에서
     $$
     \begin{aligned}
     &w(x, t) \\
     &= \min_{z} \Bigl\{(t - s)\mathsf{L}\Bigl(\frac{x - z}{t - s}\Bigr) \\
     &\qquad\quad + w(z, s)\Bigr\}
     \end{aligned}
     $$
     이고 최솟값은 $z \in \mathbb{R}^n$에 대한 것이다.
   - (ii) $y$가 $(x, t)$의 최소점이면 $z = y + \tfrac{s}{t}(x - y)$는 (i)의 최솟값을 이루고, $s > 0$이면 $y$는 $(z, s)$의 최소점이기도 하다. 특히 $\zeta = (x - y)/t$라 하면
     $$
     \begin{aligned}
     &w(x, t) = (t - s)\mathsf{L}(\zeta) \\
     &\quad + w(x - (t - s)\zeta, s)
     \end{aligned}
     $$
     이다.
4. (립시츠) 모든 $x$, $x'$과 $0 \le s \le t$에서
   $$
   \begin{aligned}
   &|w(x, t) - w(x', t)| \\
   &\quad \le G\lVert x - x' \rVert, \\
   &-(t - s)M_G \\
   &\quad \le w(x, t) - w(x, s) \\
   &\quad \le (t - s)\mathsf{L}(0)
   \end{aligned}
   $$
   이다. 따라서 $w$는 $E_\infty$에서 립시츠이다.
5. (미분가능한 점) $t > 0$이고 $w$가 $(x, t)$에서 미분가능하다고 하자. $p = \operatorname{grad}_x w(x, t)$로 둔다.
   - (i) $\partial_t w(x, t) + H(p) = 0$이다.
   - (ii) $y$가 $(x, t)$의 최소점이고 $\zeta = (x - y)/t$이면 $H(p) + \mathsf{L}(\zeta) = \langle p, \zeta \rangle$이다. $H$가 $p$에서 미분가능하면 최소점은 $x - t\operatorname{grad} H(p)$ 하나뿐이다.
6. (단조와 비확대) $\tilde g : \mathbb{R}^n \to \mathbb{R}$도 립시츠이고 $\tilde w$가 $\tilde g$로 정한 함수라 하자. $c$가 실수이고 모든 $y$에서 $g(y) \le \tilde g(y) + c$이면 $E_\infty$에서 $w \le \tilde w + c$이다. 따라서 $g - \tilde g$가 유계이면 모든 $t \ge 0$에서
   $$
   \begin{aligned}
   &\sup_{x} |w(x, t) - \tilde w(x, t)| \\
   &\quad \le \sup_{x} |g(x) - \tilde g(x)|
   \end{aligned}
   $$
   이다.
7. (매끄러운 해와 같다) $H$와 $g$가 두 번 연속미분가능하고, $0 < T' \le \infty$이며 $v$가 초깃값이 $g$인 $E_{T'}$ 위의 매끄러운 해이면 $E_{T'}$에서 $v = w$이다.
:::

:::english
Let $n$ be a natural number. The notation $E_T$, $G_T$, $\partial_t$, $\operatorname{grad}_x$ and the notion of smooth solution are those of the theorem on smooth solutions of the Hamilton–Jacobi equation, and the star denotes the convex conjugate. A function $f : \mathbb{R}^n \to \mathbb{R}$ is **superlinear** if for every real $R \ge 0$ there is a real $\rho$ with $f(p) \ge R\lVert p \rVert$ whenever $\lVert p \rVert \ge \rho$.

Let $H : \mathbb{R}^n \to \mathbb{R}$ be convex and superlinear, $G \ge 0$, and let $g : \mathbb{R}^n \to \mathbb{R}$ be $G$-Lipschitz. By (1) the conjugate $\mathsf{L} = H^{\star}$ is defined on all of $\mathbb{R}^n$. For $R \ge 0$ put $M_R = \max\{H(p) : \lVert p \rVert \le R\}$. Define $w : E_\infty \to \mathbb{R}$ by $w(x, 0) = g(x)$ and, for $t > 0$, by the **Hopf–Lax formula**
$$
w(x, t) = \min_{y \in \mathbb{R}^n} \Bigl\{t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + g(y)\Bigr\};
$$
the minimum exists by (2), and a point $y$ attaining it is called a **minimizer** for $(x, t)$. The following hold.

1. (The dual function) (i) For every $q$ the set $\{\langle p, q \rangle - H(p) : p \in \mathbb{R}^n\}$ has a maximum, and $\mathsf{L}(q)$ is that maximum. The function $\mathsf{L} : \mathbb{R}^n \to \mathbb{R}$ is convex, continuous and superlinear. (ii) $\mathsf{L}(q) \ge R\lVert q \rVert - M_R$ for all $R \ge 0$ and all $q$. (iii) For every $p$, $H(p)$ is the maximum of $\{\langle p, q \rangle - \mathsf{L}(q) : q \in \mathbb{R}^n\}$.
2. (Minimizers) The number $C = \mathsf{L}(0) + M_{G+1}$ is nonnegative. If $t > 0$, then $(x, t)$ has a minimizer, and every minimizer $y$ satisfies $\lVert x - y \rVert \le Ct$.
3. (Semigroup property) Let $0 \le s < t$. (i) For all $x$, $w(x, t) = \min_{z \in \mathbb{R}^n} \{(t - s)\mathsf{L}((x - z)/(t - s)) + w(z, s)\}$. (ii) If $y$ is a minimizer for $(x, t)$, then $z = y + \tfrac{s}{t}(x - y)$ attains the minimum in (i), and if $s > 0$ then $y$ is also a minimizer for $(z, s)$. In particular, with $\zeta = (x - y)/t$, $w(x, t) = (t - s)\mathsf{L}(\zeta) + w(x - (t - s)\zeta, s)$.
4. (Lipschitz) For all $x, x'$ and $0 \le s \le t$, $|w(x, t) - w(x', t)| \le G\lVert x - x' \rVert$ and $-(t - s)M_G \le w(x, t) - w(x, s) \le (t - s)\mathsf{L}(0)$. Hence $w$ is Lipschitz on $E_\infty$.
5. (Points of differentiability) Let $t > 0$, let $w$ be differentiable at $(x, t)$, and put $p = \operatorname{grad}_x w(x, t)$. (i) $\partial_t w(x, t) + H(p) = 0$. (ii) If $y$ is a minimizer for $(x, t)$ and $\zeta = (x - y)/t$, then $H(p) + \mathsf{L}(\zeta) = \langle p, \zeta \rangle$. If $H$ is differentiable at $p$, the only minimizer is $x - t\operatorname{grad} H(p)$.
6. (Monotone and nonexpansive) Let $\tilde g : \mathbb{R}^n \to \mathbb{R}$ also be Lipschitz and let $\tilde w$ be the function defined from $\tilde g$. If $c$ is real and $g(y) \le \tilde g(y) + c$ for all $y$, then $w \le \tilde w + c$ on $E_\infty$. Hence, if $g - \tilde g$ is bounded, $\sup_x |w(x, t) - \tilde w(x, t)| \le \sup_x |g(x) - \tilde g(x)|$ for all $t \ge 0$.
7. (Agreement with smooth solutions) If $H$ and $g$ are twice continuously differentiable, $0 < T' \le \infty$, and $v$ is a smooth solution on $E_{T'}$ with initial value $g$, then $v = w$ on $E_{T'}$.
:::

## 직관

시각 $t$에 $x$에 도착해야 하는 사람이 출발점 $y$를 스스로 고른다고 합시다. 출발점에는 입장료 $g(y)$가 있고, 속도 $q$로 움직이면 단위 시각마다 $\mathsf{L}(q)$의 비용이 듭니다. $\mathsf{L}$이 볼록하므로 빠르기를 바꾸어 가며 가는 것보다 한결같이 가는 것이 비싸지 않습니다. 그래서 전체 비용은 $t\,\mathsf{L}((x - y)/t) + g(y)$이고, 가장 싼 값이 $w(x, t)$입니다.

이렇게 보면 (3)은 당연한 말입니다. 시각 $t$까지 가장 싸게 오는 길은 중간 시각 $s$에 어디엔가 있고, 거기까지도 가장 싸게 와야 합니다. 방정식은 이 문장을 아주 짧은 시각 $h$에 적용한 것입니다. 속도 $q$로 $h$만큼 온 길과 비교하면 $\partial_t w + \langle \operatorname{grad}_x w, q \rangle \le \mathsf{L}(q)$이고, 가장 좋은 속도에서는 등호입니다. 모든 $q$에 대해 모으면 $-\partial_t w = \max_q(\langle p, q \rangle - \mathsf{L}(q)) = H(p)$가 나옵니다.

[[smooth-solutions-of-the-hamilton-jacobi-equation|매끄러운 해]]는 특성직선이 만나기 전까지만 있었습니다. 직선 여러 개가 한 점 $(x, t)$에 모이면 어느 직선의 값을 쓸지 정해야 하는데, 호프–랙스 공식은 그 가운데 가장 작은 값을 고르는 규칙입니다. 그래서 시각에 제한이 없습니다. 값을 갈아타는 곳에서는 기울기가 끊어질 수 있고, (5)는 그런 점에 대해서는 아무 말도 하지 않습니다. 미분가능하지 않은 점이 얼마나 많은지도 이 항목은 말하지 않습니다.

"초선형"은 변분법에서 라그랑지안이 속도에 대해 일차보다 빨리 자란다는 뜻으로도 쓰였습니다. 여기서는 위에 적은 대로 $\mathbb{R}^n$의 함수 하나에 대한 말입니다. 빨리 가는 비용이 거리보다 빨리 커지므로 아주 먼 출발점은 이득이 없고, 이것이 (2)에서 최소점이 $Ct$ 안에 있는 까닭입니다.

## 증명

:::idea
(1)의 (ii)로 $\mathsf{L}$의 성장을 $g$의 립시츠 상수보다 크게 하면 최소점이 가까이 있다. 반군 성질은 $\mathsf{L}$의 볼록성과 선분 위의 중간점에서 나온다. 나머지는 반군 성질을 짧은 시각에 쓴 것이다.
:::

:::hint
(2)에서는 $y = x$일 때의 값 $t\mathsf{L}(0) + g(x)$와 비교하세요. $R = G + 1$로 (1)의 (ii)를 씁니다.
:::

:::hint
(5)에서는 (3)의 (i)에 $s = t - h$, $z = x - hq$를 넣고 $h$로 나눈 뒤 $h$를 $0$으로 보내세요. 반대쪽 부등식은 (3)의 (ii)에서 나옵니다.
:::

:::proof
$H$는 $\mathbb{R}^n$ 전체의 볼록함수이므로 연속이다([[convex-functions-are-locally-lipschitz|볼록함수는 국소적으로 립시츠이다]]의 (3)의 (i)). $\mathbb{R}^n$의 닫힌 공은 [[heine-borel-in-rn|콤팩트]]하므로 $M_R$이 있다([[extreme-value-theorem-for-compact-spaces|콤팩트 공간의 최대·최소 정리]]).

**1의 증명.** 먼저 볼록이고 초선형인 함수 $f : \mathbb{R}^n \to \mathbb{R}$가 어떤 것이든 모든 $q$에서 $\langle p, q \rangle - f(p)$가 최댓값을 갖는 것을 보인다. $R = \lVert q \rVert + 1$에 대한 $\rho$를 잡으면, $\lVert p \rVert \ge \max\{\rho, |f(0)|\}$일 때 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해
$$
\begin{aligned}
\langle p, q \rangle - f(p) &\le -\lVert p \rVert \\
&\le -f(0)
\end{aligned}
$$
이다. 오른쪽은 $p = 0$에서의 값이므로, 반지름이 $\max\{\rho, |f(0)|\}$인 닫힌 공 위의 최댓값이 전체의 최댓값이다.

(ii) $q \ne 0$이면 $p = Rq/\lVert q \rVert$를 넣어 $\mathsf{L}(q) \ge R\lVert q \rVert - H(p) \ge R\lVert q \rVert - M_R$이다. $q = 0$이면 $p = 0$을 넣어 $\mathsf{L}(0) \ge -H(0) \ge -M_R$이다.

(i) 앞의 사실을 $f = H$에 쓰면 첫 문장이다. $\mathsf{L}$은 켤레함수이므로 볼록이고(켤레함수의 (2)), $\mathbb{R}^n$ 전체에서 정의되었으므로 연속이다. $R \ge 0$이면 (ii)를 $R + 1$에 써서, $\lVert q \rVert \ge |M_{R+1}|$일 때 $\mathsf{L}(q) \ge R\lVert q \rVert + \lVert q \rVert - M_{R+1} \ge R\lVert q \rVert$이다. 따라서 $\mathsf{L}$은 초선형이다.

(iii) $H$는 닫힌집합 $\mathbb{R}^n$ 위의 연속인 볼록함수이므로 [[epigraph-and-closed-convex-function|닫힌 볼록함수]]이고(그 항목의 (4)의 (i)), [[fenchel-moreau-theorem|펜셸–모로 정리]]의 (2)의 (i)에 의해 $H = \mathsf{L}^{\star}$이다. 앞의 사실을 $f = \mathsf{L}$에 쓰면 상한은 최댓값이다.

**2의 증명.** (1)의 (ii)에 $q = 0$, $R = G + 1$을 넣으면 $C \ge 0$이다. $y \in \mathbb{R}^n$이고 $\zeta = (x - y)/t$라 하자. $g(y) \ge g(x) - Gt\lVert \zeta \rVert$이므로 (1)의 (ii)에 의해
$$
\begin{aligned}
&t\,\mathsf{L}(\zeta) + g(y) \\
&\ \ge t(G + 1)\lVert \zeta \rVert - tM_{G+1} \\
&\qquad + g(x) - Gt\lVert \zeta \rVert \\
&\ = g(x) + t\lVert \zeta \rVert - tM_{G+1}
\end{aligned}
$$
이다. $y = x$에서의 값은 $g(x) + t\,\mathsf{L}(0)$이다. 그러므로 $y$에서의 값이 $x$에서의 값 이하이면 $\lVert \zeta \rVert \le C$, 곧 $\lVert x - y \rVert \le Ct$이다. 닫힌 공 $\{y : \lVert x - y \rVert \le Ct\}$는 콤팩트이고 $x$를 원소로 가지며, $y$의 함수 $t\,\mathsf{L}((x - y)/t) + g(y)$는 연속이므로 이 공 위의 최솟값이 전체의 최솟값이다. 최소점은 모두 이 공에 든다.

**3의 증명.** $s = 0$이면 (i)은 정의이고, (ii)의 $z$는 $y$이며 식은 최소점의 정의이다. $s > 0$이라 하자.

$z \in \mathbb{R}^n$을 잡고 $y'$을 $(z, s)$의 최소점이라 하자.
$$
\begin{aligned}
&\frac{x - y'}{t} = \frac{t - s}{t}\cdot\frac{x - z}{t - s} \\
&\qquad + \frac{s}{t}\cdot\frac{z - y'}{s}
\end{aligned}
$$
이고 $\mathsf{L}$은 볼록이므로
$$
\begin{aligned}
&w(x, t) \le t\,\mathsf{L}\Bigl(\frac{x - y'}{t}\Bigr) + g(y') \\
&\ \le (t - s)\mathsf{L}\Bigl(\frac{x - z}{t - s}\Bigr) \\
&\qquad + s\,\mathsf{L}\Bigl(\frac{z - y'}{s}\Bigr) + g(y') \\
&\ = (t - s)\mathsf{L}\Bigl(\frac{x - z}{t - s}\Bigr) + w(z, s)
\end{aligned}
$$
이다. 이제 $y$가 $(x, t)$의 최소점이고 $\zeta = (x - y)/t$, $z = y + \tfrac{s}{t}(x - y)$라 하자. $z - y = s\zeta$이고 $x - z = (t - s)\zeta$이므로
$$
\begin{aligned}
&w(x, t) = t\,\mathsf{L}(\zeta) + g(y) \\
&\ = (t - s)\mathsf{L}(\zeta) + s\,\mathsf{L}(\zeta) + g(y) \\
&\ \ge (t - s)\mathsf{L}(\zeta) + w(z, s)
\end{aligned}
$$
이다. 앞의 부등식과 합치면 등호이다. 따라서 (i)의 최솟값이 있고 $z$가 그것을 이루며, $s\,\mathsf{L}((z - y)/s) + g(y) = w(z, s)$이므로 $y$는 $(z, s)$의 최소점이다.

**4의 증명.** $t = 0$이면 첫 부등식은 $g$의 가정이다. $t > 0$이고 $y$가 $(x, t)$의 최소점이면 $y' = y + x' - x$에 대하여 $x' - y' = x - y$이므로
$$
\begin{aligned}
&w(x', t) \le t\,\mathsf{L}\Bigl(\frac{x - y}{t}\Bigr) + g(y') \\
&\quad \le w(x, t) + G\lVert x - x' \rVert
\end{aligned}
$$
이다. $x$와 $x'$을 바꾸면 첫 부등식이다.

$s = t$이면 둘째 줄은 자명하다. $s < t$이면 (3)의 (i)에 $z = x$를 넣어 $w(x, t) \le (t - s)\mathsf{L}(0) + w(x, s)$이다. 또 (3)의 (ii)의 $\zeta$에 대하여 첫 부등식과 (1)의 (ii)를 $R = G$에 쓰면
$$
\begin{aligned}
&w(x, t) - w(x, s) \\
&\ \ge (t - s)\bigl(\mathsf{L}(\zeta) - G\lVert \zeta \rVert\bigr) \\
&\ \ge -(t - s)M_G
\end{aligned}
$$
이다. $\Lambda = \max\{|\mathsf{L}(0)|, |M_G|\}$라 하면 $|w(x, t) - w(x', s)| \le G\lVert x - x' \rVert + \Lambda|t - s|$이므로 $w$는 $(G + \Lambda)$-립시츠이다.

**5의 증명.** (i) $q \in \mathbb{R}^n$이고 $0 < h < t$이면 (3)의 (i)에 의해 $w(x, t) - w(x - hq, t - h) \le h\,\mathsf{L}(q)$이다. $h$로 나누고 $h \to 0$으로 보내면, $w$가 $(x, t)$에서 미분가능하므로
$$
\langle p, q \rangle + \partial_t w(x, t) \le \mathsf{L}(q)
$$
이다. $q$는 임의이므로 (1)의 (iii)에 의해 $\partial_t w(x, t) + H(p) \le 0$이다. 한편 $y$가 최소점이고 $\zeta = (x - y)/t$이면 (3)의 (ii)에 의해 $0 < h < t$에서 $w(x, t) - w(x - h\zeta, t - h) = h\,\mathsf{L}(\zeta)$이므로
$$
\langle p, \zeta \rangle + \partial_t w(x, t) = \mathsf{L}(\zeta)
$$
이다. (1)의 (iii)에 의해 $\langle p, \zeta \rangle - \mathsf{L}(\zeta) \le H(p)$이므로 $\partial_t w(x, t) \ge -H(p)$이다.

(ii) 마지막 등식에 $\partial_t w(x, t) = -H(p)$를 넣으면 첫 문장이다. 그러면 모든 $p' \in \mathbb{R}^n$에서
$$
\begin{aligned}
H(p') - \langle p', \zeta \rangle &\ge -\mathsf{L}(\zeta) \\
&= H(p) - \langle p, \zeta \rangle
\end{aligned}
$$
이므로, $p'$의 함수 $H(p') - \langle p', \zeta \rangle$는 $p$에서 최소이다. $H$가 $p$에서 미분가능하면 그 점에서 그래디언트가 $0$이므로([[first-order-optimality-and-normal-cone|일계 최적성 조건과 법선 뿔]]의 (4)의 (i), (iii)) $\zeta = \operatorname{grad} H(p)$이고 $y = x - t\operatorname{grad} H(p)$이다.

**6의 증명.** $t = 0$이면 가정이다. $t > 0$이면 모든 $y$에서 $t\,\mathsf{L}((x - y)/t) + g(y) \le t\,\mathsf{L}((x - y)/t) + \tilde g(y) + c$이므로 양쪽의 최솟값을 비교한다. 뒤의 문장은 $c = \sup_x|g(x) - \tilde g(x)|$로 두고 $g$와 $\tilde g$를 바꾸어 한 번 더 쓴 것이다.

**7의 증명.** $t = 0$이면 둘 다 $g$이다. $(x, t) \in G_{T'}$이라 하자. $y \in \mathbb{R}^n$이고 $\zeta = (x - y)/t$일 때 $\varphi(s) = v(y + s\zeta, s)$는 $[0, t]$에서 연속이고 $0 < s < t$에서 미분가능하며, $b = \operatorname{grad}_x v(y + s\zeta, s)$라 하면 (1)의 (i)에 의해
$$
\varphi'(s) = \langle b, \zeta \rangle - H(b) \le \mathsf{L}(\zeta)
$$
이다([[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (2)). [[mean-value-theorem|평균값 정리]]에 의해 $v(x, t) \le g(y) + t\,\mathsf{L}(\zeta)$이고, $y$는 임의이므로 $v(x, t) \le w(x, t)$이다.

거꾸로 매끄러운 해의 정리의 (3)의 (i)에 의해, $y \in \mathbb{R}^n$이 있어 $p = \operatorname{grad} g(y)$, $\zeta = \operatorname{grad} H(p)$라 할 때 $x = y + t\zeta$이고 $v(x, t) = g(y) + t(\langle p, \zeta \rangle - H(p))$이다. $H$는 볼록이므로 모든 $p'$에서 $H(p') \ge H(p) + \langle p' - p, \zeta \rangle$이고(일계 최적성 조건과 법선 뿔의 (2)의 (i)), 따라서 $\langle p', \zeta \rangle - H(p')$은 $p' = p$에서 최대이며 $\mathsf{L}(\zeta) = \langle p, \zeta \rangle - H(p)$이다. 그러므로 $v(x, t) = g(y) + t\,\mathsf{L}((x - y)/t) \ge w(x, t)$이다.
:::

## 예시와 반례

:::example[이차 해밀토니안]
$H(p) = \tfrac12\lVert p \rVert^2$이면 $\langle p, q \rangle - \tfrac12\lVert p \rVert^2$은 $p = q$에서 최대이므로 $\mathsf{L}(q) = \tfrac12\lVert q \rVert^2$이고
$$
w(x, t) = \min_{y} \Bigl\{\frac{\lVert x - y \rVert^2}{2t} + g(y)\Bigr\}
$$
입니다. $g(x) = \langle a, x \rangle$이면 최소점은 $y = x - ta$이고 $w(x, t) = \langle a, x \rangle - \tfrac{t}{2}\lVert a \rVert^2$입니다. 이때 $G = \lVert a \rVert$, $C = \tfrac12(G + 1)^2$이고, 최소점까지의 거리 $tG$는 $Ct$ 이하입니다.
:::

:::example[상수인 초깃값]
$g$가 상수 $c$이면 $w(x, t) = c + t\min_q\mathsf{L}(q)$입니다. (1)의 (iii)에 $p = 0$을 넣으면 $\min_q\mathsf{L}(q) = -H(0)$이므로 $w(x, t) = c - tH(0)$입니다. $H$가 $0$에서 최소일 필요는 없습니다. $G = 0$이므로 (4)의 아래쪽 한계 $-tM_0$과 꼭 같습니다.
:::

:::counterexample[초깃값이 너무 빨리 줄면 최솟값이 없다]
$n = 1$, $H(p) = \tfrac12p^2$, $g(y) = -y^2$이라 합시다. $g$는 립시츠가 아닙니다. $\tfrac{(x - y)^2}{2t} - y^2$의 $y^2$의 계수는 $\tfrac{1}{2t} - 1$이므로, $t > \tfrac12$이면 $y$가 커질 때 아래로 유계가 아닙니다. 공식의 오른쪽을 정할 수 없습니다.
:::

:::counterexample[초선형이 아닌 해밀토니안]
$H(p) = \lVert p \rVert$는 볼록이지만 초선형이 아닙니다. $\lVert q \rVert \le 1$이면 $\langle p, q \rangle - \lVert p \rVert$의 최댓값은 $0$이지만, $\lVert q \rVert > 1$이면 $p = rq$를 넣었을 때 $r$이 커지면서 얼마든지 커집니다. 켤레함수는 단위 공에서만 정의되고 (1)이 성립하지 않습니다. 속도가 $1$을 넘을 수 없는 경우라고 보면 공식은 $\lVert x - y \rVert \le t$인 $y$에서의 $g$의 최솟값이 되어야 할 것입니다.
:::

## 확인 질문

:::check[(5)에서 미분가능한 점의 최소점이 하나뿐이라면, 최소점이 둘인 점에서는 무엇을 알 수 있는가?]
$H$가 모든 점에서 미분가능하다고 합시다. $(x, t)$의 최소점이 둘 이상이면 (5)의 (ii)의 대우에 의해 $w$는 $(x, t)$에서 미분가능하지 않습니다. 예를 들어 $n = 1$, $H(p) = \tfrac12p^2$, $g(y) = -|y|$이면 $(0, t)$에서 $\tfrac{y^2}{2t} - |y|$는 $y = t$와 $y = -t$ 둘 다에서 최소이므로 $w$는 $(0, t)$에서 미분가능하지 않습니다.
:::

:::check[w의 x에 대한 립시츠 상수가 시간이 지나도 커지지 않는 까닭은?]
$(x, t)$로 가는 길을 통째로 $x' - x$만큼 옮기면 $(x', t)$로 가는 길이 되고, 가는 비용은 그대로입니다. 바뀌는 것은 출발점의 값 $g$뿐이므로 차는 $G\lVert x - x' \rVert$ 이하입니다. 해밀토니안이 위치에 기대면 길을 옮길 때 비용도 바뀌므로 이 논법을 그대로 쓸 수 없습니다.
:::
