---
title: 내시 협상 해의 공리
title_en: Axioms for the Nash Bargaining Solution
aliases: [내시 협상 정리, 내시의 협상 정리, 협상 규칙, 무관한 대안으로부터의 독립, 칼라이–스모로딘스키 해, Nash bargaining theorem, independence of irrelevant alternatives, Kalai–Smorodinsky solution, scale invariance]
kind: theorem
proof: full
field: game-theory
msc: ["91A12", "91B26"]
level: undergrad
summary: 협상 문제마다 점을 하나씩 정하는 규칙에 네 조건을 둔다. 둘 다 더 얻는 점이 없다는 것, 두 사람을 바꾸어도 같은 문제에서는 두 좌표가 같다는 것, 좌표마다 눈금을 바꾸면 답도 따라 바뀐다는 것, 답을 남기고 다른 점을 버려도 답이 그대로라는 것이다. 네 조건을 모두 만족하는 규칙은 내시 협상 해뿐임을 증명하고, 조건을 하나씩 뺄 때의 다른 규칙을 든다.
requires: [nash-bargaining-solution, shapley-value-axioms, componentwise-order-on-rn, real-function-space, euclidean-metric-on-rn, convex-set, polyhedron, compact-space, closed-subset-of-compact, heine-borel-in-rn, continuity-of-maps-into-rn, order-properties-of-reals, absolute-value]
sources:
  - ref: de-jonge-automated-negotiation
    loc: "5.6.1절, Definitions 5.6.5–5.6.7, 공리 A1–A4, p.187–188, Theorem 5.6.1, p.189; 5.6.2절, p.190–193, Theorem 5.6.2, p.193; 5.6.3절 The Max-Sum Solution, p.194–195; 식 (2.3), p.35; Definition 2.3.3, p.51"
    checked: original
    note: "공리 A1 Pareto-optimality, A2 Symmetry, A3 Invariance under linear transformations, A4 Independence of irrelevant alternatives 가 차례로 이 항목의 (Par), (Sym), (Aff), (IIA) 이다. 출처의 공리는 제안에 대해 적혀 있고 이 항목은 이득의 쌍에 대해 적는다. A1 은 Definition 2.3.3 의 dominated 되지 않는다는 조건이라 (Par) 보다 강하다. Theorem 5.6.1 은 네 공리를 만족하는 제안이 Nash product 를 가장 크게 하고 이득의 쌍이 하나라는 것이며 증명은 적지 않는다. p.190 은 대칭인 문제로 옮긴다는 생각을 말로 적는다. (3)의 (iv)의 규칙은 Theorem 5.6.2(p.193) 의 해와 같은 생각이다. 출처는 두 사람의 가장 큰 이득을 제안 전체에서 잡고(식 (2.3), p.35), 이 항목은 F⁺ 에서 잡는다. (3)의 (iii)의 규칙은 5.6.3절의 Max-Sum solution 과 같은 생각이다. 출처는 두 이득의 합이 가장 큰 제안을 고르고 그 가운데 |u₁ − u₂| 가 가장 작은 것을 고르며(p.194), 두 이득 함수에 서로 다른 일차변환을 하는 A3 은 이 해에 그대로 요구하기에 너무 강하다고 적는다(p.195). p.190–191 은 내시 협상 해와 이 해를 견주는 다른 예를 든다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[nash-bargaining-solution|협상 문제]] $(F, d)$와 $F^+_d$, $\Pi_d$, $\operatorname{Nb}(F, d)$는 그 항목의 것이고, $\mathbb{R}^2$의 $\le$와 $<$는 [[componentwise-order-on-rn|성분별 순서]]의 것이다. 협상 문제 전체의 집합을 $\mathcal{B}$로 쓴다. $\mathcal{B}$는 $\mathscr{P}(\mathbb{R}^2) \times \mathbb{R}^2$의 부분집합이다. $x \in \mathbb{R}^2$에 대하여 $\rho(x) = (x_2, x_1)$로 쓴다.

**협상 규칙.** 함수 $g : \mathcal{B} \to \mathbb{R}^2$로서 모든 $(F, d) \in \mathcal{B}$에서 $g(F, d) \in F^+_d$인 것을 **협상 규칙**이라 한다. 협상 규칙 $g$에 대한 네 조건을 다음과 같이 정한다. 이 조건들은 [[shapley-value-axioms|섀플리 값의 공리]]의 네 조건과 다른 것이다.

- (Par) (둘 다 더 얻는 점이 없다) 모든 $(F, d) \in \mathcal{B}$에서, $g(F, d) < x$인 $x \in F$가 없다.
- (Sym) (두 사람 바꾸기) $(F, d) \in \mathcal{B}$이고 $\rho(F) = F$, $d_1 = d_2$이면, $g(F, d)$의 두 성분이 같다.
- (Aff) (눈금 바꾸기) $(F, d) \in \mathcal{B}$이고 $a_1, a_2 > 0$과 $b_1, b_2$가 실수이며 $\tau(x) = (a_1x_1 + b_1,\ a_2x_2 + b_2)$이면, $g(\tau(F), \tau(d)) = \tau(g(F, d))$이다. 내시 협상 해의 (4)에 의해 $(\tau(F), \tau(d)) \in \mathcal{B}$이다.
- (IIA) (무관한 대안으로부터의 독립) $(F, d)$와 $(G, d)$가 $\mathcal{B}$의 원소이고 $F \subseteq G$이며 $g(G, d) \in F$이면, $g(F, d) = g(G, d)$이다.

다음이 성립한다.

1. (내시 협상 해는 네 조건을 만족한다) $(F, d)$를 $\operatorname{Nb}(F, d)$로 보내는 함수는 협상 규칙이고 (Par), (Sym), (Aff), (IIA)를 모두 만족한다.
2. (내시의 정리) 협상 규칙 $g$가 (Par), (Sym), (Aff), (IIA)를 모두 만족하면, 모든 $(F, d) \in \mathcal{B}$에서 $g(F, d) = \operatorname{Nb}(F, d)$이다.
3. (조건을 하나 뺀 예) 다음 네 규칙은 모든 $(F, d) \in \mathcal{B}$에서 점을 정확히 하나 정하는 협상 규칙이고, 저마다 네 조건 가운데 적힌 하나만 만족하지 않는다.
   - (i) (Par)를 만족하지 않는 규칙: $d \in F$이면 $d$이고, $d \notin F$이면 $\operatorname{Nb}(F, d)$이다.
   - (ii) (Sym)을 만족하지 않는 규칙: $F^+_d$에서 첫째 성분이 가장 큰 점 가운데 둘째 성분이 가장 큰 점이다.
   - (iii) (Aff)를 만족하지 않는 규칙: $F^+_d$에서 $x_1 + x_2$가 가장 큰 점 가운데 $|(x_1 - d_1) - (x_2 - d_2)|$가 가장 작은 점이다.
   - (iv) (IIA)를 만족하지 않는 규칙: $F^+_d$에서 첫째 성분과 둘째 성분의 최댓값을 $M_1$, $M_2$라 할 때, $x \in F^+_d$이고
     $$
     \frac{x_1 - d_1}{M_1 - d_1} = \frac{x_2 - d_2}{M_2 - d_2}
     $$
     인 점 가운데 이 비가 가장 큰 점이다. $M_1 > d_1$이고 $M_2 > d_2$이다.
:::

:::english
Bargaining problems $(F, d)$, $F^+_d$, $\Pi_d$ and $\operatorname{Nb}(F, d)$ are those of the entry on the Nash bargaining solution, and $\le$ and $<$ on $\mathbb{R}^2$ are those of the componentwise order. We write $\mathcal{B}$ for the set of all bargaining problems. It is a subset of $\mathscr{P}(\mathbb{R}^2) \times \mathbb{R}^2$. For $x \in \mathbb{R}^2$ we write $\rho(x) = (x_2, x_1)$.

**Bargaining rules.** A function $g : \mathcal{B} \to \mathbb{R}^2$ with $g(F, d) \in F^+_d$ for every $(F, d) \in \mathcal{B}$ is called a **bargaining rule**. We consider the following four conditions on a bargaining rule $g$. They are different from the four conditions in the entry on axioms for the Shapley value.

- (Par) (No point better for both) For every $(F, d) \in \mathcal{B}$ there is no $x \in F$ with $g(F, d) < x$.
- (Sym) (Exchanging the two players) If $(F, d) \in \mathcal{B}$, $\rho(F) = F$ and $d_1 = d_2$, then the two coordinates of $g(F, d)$ are equal.
- (Aff) (Change of scale) If $(F, d) \in \mathcal{B}$, $a_1, a_2 > 0$ and $b_1, b_2$ are real numbers, and $\tau(x) = (a_1x_1 + b_1,\ a_2x_2 + b_2)$, then $g(\tau(F), \tau(d)) = \tau(g(F, d))$. By (4) of the entry on the Nash bargaining solution, $(\tau(F), \tau(d)) \in \mathcal{B}$.
- (IIA) (Independence of irrelevant alternatives) If $(F, d)$ and $(G, d)$ are elements of $\mathcal{B}$, $F \subseteq G$ and $g(G, d) \in F$, then $g(F, d) = g(G, d)$.

The following hold.

1. (The Nash bargaining solution satisfies the four conditions) The function sending $(F, d)$ to $\operatorname{Nb}(F, d)$ is a bargaining rule and satisfies all of (Par), (Sym), (Aff), (IIA).
2. (Nash's theorem) If a bargaining rule $g$ satisfies all of (Par), (Sym), (Aff), (IIA), then $g(F, d) = \operatorname{Nb}(F, d)$ for every $(F, d) \in \mathcal{B}$.
3. (Examples with one condition left out) Each of the following four rules determines exactly one point for every $(F, d) \in \mathcal{B}$, is a bargaining rule, and fails only the indicated one of the four conditions.
   - (i) A rule failing (Par): $d$ if $d \in F$, and $\operatorname{Nb}(F, d)$ if $d \notin F$.
   - (ii) A rule failing (Sym): among the points of $F^+_d$ with the largest first coordinate, the one with the largest second coordinate.
   - (iii) A rule failing (Aff): among the points of $F^+_d$ with the largest $x_1 + x_2$, the one with the smallest $|(x_1 - d_1) - (x_2 - d_2)|$.
   - (iv) A rule failing (IIA): let $M_1$, $M_2$ be the largest values of the first and the second coordinate on $F^+_d$. Among the points $x \in F^+_d$ with
     $$
     \frac{x_1 - d_1}{M_1 - d_1} = \frac{x_2 - d_2}{M_2 - d_2}
     $$
     take the one for which this ratio is largest. Here $M_1 > d_1$ and $M_2 > d_2$.
:::

## 직관

협상 규칙은 협상 문제 하나의 답이 아니라, 모든 협상 문제에 답을 하나씩 정해 주는 함수입니다. (Par)와 (Sym)은 문제 하나에서 답이 어떠해야 하는지를 말하고, (Aff)와 (IIA)는 서로 다른 문제의 답을 이어 줍니다. 네 조건이 바람직한지는 이 정리의 물음이 아닙니다. 정리는 네 조건을 모두 받아들이면 규칙이 하나로 정해진다고 말할 뿐입니다.

(Aff)는 이득의 눈금과 원점을 사람마다 따로 바꾸어도 된다는 조건으로 읽을 수 있습니다. 그래서 한 사람의 이득과 다른 사람의 이득을 같은 자로 견주는 규칙은 (Aff)를 만족하지 않을 수 있습니다. (3)의 (iii)이 그런 예입니다. (IIA)는 큰 집합 $G$에서 답이 된 점이 작은 집합 $F$에도 있으면, 버려진 점들은 답에 영향을 주지 않는다는 조건입니다.

(2)의 증명은 답을 이미 아는 문제로 옮겨 가는 것입니다. (Aff)로 눈금을 바꾸어 내시 협상 해가 $(1, 1)$이 되게 하면, $F$ 전체가 직선 $x_1 + x_2 = 2$의 한쪽에 놓입니다. 이 직선까지 $F$를 두 사람에 대해 대칭인 큰 집합 $G$로 넓히면 $G$에서의 답은 (Sym)과 (Par)로 $(1, 1)$일 수밖에 없고, (IIA)로 $F$에 돌아옵니다. 내시 협상 해의 (2)의 부등식이 "넓힐 자리가 있다"는 것을 보장합니다.

(3)은 네 조건 가운데 어느 하나도 나머지에서 따라 나오지 않는다는 것을 보여 줍니다. (iv)의 규칙은 칼라이–스모로딘스키 해의 한 꼴입니다. 두 사람이 저마다 얻을 수 있는 최댓값을 재는 기준으로 삼으므로, 답이 아닌 점을 버려도 그 최댓값이 바뀌면 답이 바뀔 수 있습니다.

## 증명

:::idea
(1)은 [[nash-bargaining-solution|내시 협상 해]]의 유일성과 (3), (4)에서 읽는다. (2)는 $\operatorname{Nb}(F, d)$가 $(1, 1)$이 되게 눈금을 바꾼 뒤, 옮긴 집합을 포함하는 대칭인 사각형에서의 답을 정하고 (IIA)로 되돌아온다.
:::

:::hint
$d = 0$이고 $\operatorname{Nb}(F, 0) = (1, 1)$이면 내시 협상 해의 (2)의 (b)는 어떤 부등식입니까?
:::

:::hint
콤팩트 볼록집합 $G$를 $F \subseteq G$, $\rho(G) = G$이고 $x_1 + x_2 \le 2$이며 $(1, 1) \in G$이게 잡으세요. $x_1 + x_2$와 $x_1 - x_2$의 범위로 정하면 편합니다.
:::

:::hint
(3)의 (iv)에서 그런 점이 있다는 것은, 첫째 성분이 $M_1$인 점과 둘째 성분이 $M_2$인 점을 잇는 선분에서 찾으세요.
:::

:::proof
**(1).** $\operatorname{Nb}(F, d) \in F^+_d$이므로 협상 규칙이다. $z = \operatorname{Nb}(F, d)$라 하자.

(Par): $x \in F$이고 $z < x$이면 $z \le x$이고 $x \ne z$이므로 내시 협상 해의 (3)에 어긋난다.

(Sym): $\rho(F) = F$이고 $d_1 = d_2$이면 $\rho(z) \in F$이고 $d \le \rho(z)$이며 $\Pi_d(\rho(z)) = \Pi_d(z)$이다. 내시 협상 해의 (1)의 유일성에 의해 $\rho(z) = z$, 곧 $z_1 = z_2$이다.

(Aff): 내시 협상 해의 (4)이다.

(IIA): $F \subseteq G$이고 $y = \operatorname{Nb}(G, d) \in F$라 하자. $d \le y$이므로 $y \in F^+_d$이고, $F^+_d \subseteq G^+_d$이므로 모든 $x \in F^+_d$에서 $\Pi_d(x) \le \Pi_d(y)$이다. 유일성에 의해 $y = \operatorname{Nb}(F, d)$이다.

**(2).** $g$가 네 조건을 만족하는 협상 규칙이고 $(F, d) \in \mathcal{B}$라 하자. $z = \operatorname{Nb}(F, d)$로 두면 $d < z$이다.

*눈금 바꾸기.* $i = 1, 2$에서 $a_i = \frac{1}{z_i - d_i} > 0$, $b_i = -a_id_i$로 두고 $\tau(x) = (a_1x_1 + b_1,\ a_2x_2 + b_2)$라 하자. $\tau(x)$의 $i$번째 성분은 $\frac{x_i - d_i}{z_i - d_i}$이므로 $\tau(d) = 0$이고 $\tau(z) = (1, 1)$이다. $F' = \tau(F)$라 하면 내시 협상 해의 (4)에 의해 $(F', 0) \in \mathcal{B}$이고 $\operatorname{Nb}(F', 0) = (1, 1)$이다. 그 항목의 (2)의 (a) ⇒ (b)에 의해 모든 $x \in F'$에서 $x_1 + x_2 \le 2$이다. 이것은 성분이 음수인 점에서도 성립한다.

*큰 집합.* $F'$은 콤팩트이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)과 (2)에 의해, 모든 $x \in F'$에서 $|x_1| \le r$, $|x_2| \le r$인 실수 $r > 0$이 있다. $R = 2r$로 두고
$$
\begin{aligned}
G = \{&x \in \mathbb{R}^2 : \\
&{-R} \le x_1 + x_2 \le 2, \\
&{-R} \le x_1 - x_2 \le R\}
\end{aligned}
$$
라 하자.

- $F' \subseteq G$이다. $x \in F'$이면 $x_1 + x_2 \le 2$이고, $|x_1 + x_2| \le 2r = R$이고 $|x_1 - x_2| \le 2r = R$이다.
- $G$는 콤팩트 볼록집합이다. $G$는 일차부등식 넷의 해 전체이므로 [[polyhedron|다면체]]이고, 그 항목의 (5)에 의해 볼록이고 닫혀 있다. $x \in G$이면 $2x_1 = (x_1 + x_2) + (x_1 - x_2)$이고 $2x_2 = (x_1 + x_2) - (x_1 - x_2)$이므로 $|x_1|$과 $|x_2|$는 $1 + R$ 이하이다. 따라서 $G$는 유계이고 하이네–보렐 정리의 (3)에 의해 콤팩트이다.
- $(G, 0) \in \mathcal{B}$이다. $(1, 1) \in G$이고 $0 < (1, 1)$이다.
- $\rho(G) = G$이다. $x_1$과 $x_2$를 바꾸면 $x_1 + x_2$는 그대로이고 $x_1 - x_2$는 부호만 바뀌므로 $\rho(G) \subseteq G$이고, $\rho(\rho(x)) = x$이므로 $G \subseteq \rho(G)$이다.

*$G$에서의 답.* (Sym)에 의해 $g(G, 0) = (c, c)$인 실수 $c$가 있다. $(c, c) \in G$이므로 $2c \le 2$, 곧 $c \le 1$이다. $c < 1$이면 $(1, 1) \in G$이고 $(c, c) < (1, 1)$이므로 (Par)에 어긋난다. 따라서 $g(G, 0) = (1, 1)$이다.

*되돌아오기.* $(1, 1) = \tau(z) \in F'$이고 $F' \subseteq G$이며 $(F', 0)$과 $(G, 0)$은 모두 $\mathcal{B}$의 원소이다. (IIA)에 의해 $g(F', 0) = (1, 1)$이다. (Aff)에 의해
$$
\begin{aligned}
\tau(g(F, d)) &= g(\tau(F), \tau(d)) \\
&= g(F', 0) \\
&= (1, 1) = \tau(z)
\end{aligned}
$$
이다. $a_1, a_2 \ne 0$이므로 $\tau$는 단사이고, $g(F, d) = z = \operatorname{Nb}(F, d)$이다.

**(3).** 네 규칙에서 되풀이해 쓰는 것을 먼저 적는다. $F^+_d$는 공집합이 아닌 콤팩트 볼록집합이다(내시 협상 해의 (1)의 증명의 첫 부분). $K$가 공집합이 아닌 $\mathbb{R}^2$의 콤팩트 부분집합이고 $f$가 $\mathbb{R}^2$ 위의 연속인 실함수이면, $f$는 $K$에서 최댓값과 최솟값을 갖고(하이네–보렐 정리의 (4)) 최댓값을 주는 점 전체는 콤팩트이다. 그것은 $K$와, 연속함수에 의한 한 점 집합의 역상인 닫힌집합의 교집합이기 때문이다. 아래의 $f$는 좌표 함수와 상수함수에 합과 곱을 쓴 것이므로 [[continuity-of-maps-into-rn]]의 (2)와 (4)에 의해 모두 연속이다. $\tau$는 (Aff)의 것이고, $x \in F^+_d$인 것은 정확히 $\tau(x) \in \tau(F)^+_{\tau(d)}$일 때이다. (IIA)에서는 $F \subseteq G$이고 $y = g(G, d) \in F$라 하며, 그러면 $y \in F^+_d \subseteq G^+_d$이다.

네 규칙이 저마다 만족하지 않는 조건은 다음 집합에서 본다. 모두 $d = 0$이다.
$$
\begin{aligned}
D = \{x \in \mathbb{R}^2 : {}&x \ge 0, \\
&x_1 + x_2 \le 2\}, \\
D' = \{x \in \mathbb{R}^2 : {}&x \ge 0, \\
&x_1 + 2x_2 \le 4\}, \\
D'' = \{x \in D : {}&x_2 \le 1\}
\end{aligned}
$$
$(D, 0)$과 $(D', 0)$은 내시 협상 해의 (5)에 의해 협상 문제이다. $D''$은 콤팩트 볼록집합 $D$와, 볼록이고 닫힌 다면체의 교집합이고 $(1, 1)$을 원소로 가지므로 $(D'', 0)$도 협상 문제이다.

*(i).* $d \in F$이면 $d \in F^+_d$이므로 협상 규칙이다.
- (Sym): $d \in F$이면 답은 $d$이고 $d_1 = d_2$이다. $d \notin F$이면 (1)이다.
- (Aff): $\tau$가 단사이므로 $\tau(d) \in \tau(F)$인 것은 정확히 $d \in F$일 때이다. $d \in F$이면 두 답이 $\tau(d)$로 같고, 아니면 (1)이다.
- (IIA): $d \in G$이면 $y = d$이고, $y \in F$이므로 $d \in F$이고 $F$에서의 답도 $d$이다. $d \notin G$이면 $d \notin F$이고 두 답이 모두 내시 협상 해이므로 (1)이다.
- (Par)는 깨진다: $D$에서의 답은 $0$인데 $(1, 1) \in D$이다.

*(ii).* 첫째 성분이 가장 큰 점 전체 $K$는 공집합이 아닌 콤팩트 집합이므로 그 가운데 둘째 성분이 가장 큰 점이 있고, 두 성분이 정해지므로 하나뿐이다.
- (Par): 답을 $z$라 하고 $x \in F$, $z < x$이면 $x \in F^+_d$이고 $x_1 > z_1$이 되어 모순이다.
- (Aff): $a_1, a_2 > 0$이므로 $\tau$는 두 점의 첫째 성분의 크고 작음과 둘째 성분의 크고 작음을 그대로 옮긴다.
- (IIA): $y$는 $G^+_d$에서 첫째 성분이 가장 크고, 그런 점 가운데 둘째 성분이 가장 크다. $y \in F^+_d \subseteq G^+_d$이므로 $F^+_d$에서도 그렇다.
- (Sym)은 깨진다: $\rho(D) = D$인데 $D$에서의 답은 $(2, 0)$이다.

*(iii).* $F^+_d$에서 $x_1 + x_2$의 최댓값을 $s$라 하고, 최댓값을 주는 점 전체를 $K$라 하자. $K$는 공집합이 아닌 콤팩트 집합이고, $F^+_d$의 두 점에서 합이 $s$이면 그 볼록 결합의 합도 $s$이므로 볼록이다. $x \in K$에 대하여 $\delta(x) = (x_1 - d_1) - (x_2 - d_2)$라 하자. $|\delta|$가 가장 작은 점은 $\delta^2$이 가장 작은 점과 같으므로 $K$에 있다. 그런 점 $x$, $y$가 서로 다르면 $x_1 + x_2 = y_1 + y_2$이므로 $\delta(x) \ne \delta(y)$이고, $|\delta(x)| = |\delta(y)|$이므로 $\delta(y) = -\delta(x) \ne 0$이다. 중점은 $K$의 원소이고 그 점에서 $\delta$의 값은 $0$이므로 $|\delta(x)|$가 가장 작다는 것과 어긋난다. 따라서 하나뿐이다.
- (Par): 답을 $z$라 하고 $x \in F$, $z < x$이면 $x \in F^+_d$이고 $x_1 + x_2 > s$가 되어 모순이다.
- (Sym): $\rho(F) = F$이고 $d_1 = d_2$이면 $\rho(K) = K$이다. $z$가 답이면 $\rho(z) \in K$이고 $|\delta(\rho(z))| = |\delta(z)|$이므로, 유일성에 의해 $\rho(z) = z$이다.
- (IIA): $y$는 $G^+_d$에서 합이 가장 크므로 $F^+_d$에서도 합이 가장 크고, $F^+_d$에서 합이 가장 큰 점은 $G^+_d$에서도 합이 가장 큰 점이다. $y$는 그런 점 전체에서 $|\delta|$가 가장 작으므로 $F^+_d$에서의 답도 $y$이다.
- (Aff)는 깨진다: $D$에서 합의 최댓값은 $2$이고 답은 $\delta = 0$인 $(1, 1)$이다. $\tau(x) = (2x_1, x_2)$이면 $\tau(D) = D'$이고 $\tau(0) = 0$이다. $D'$에서 $x_1 + x_2 \le x_1 + 2x_2 \le 4$이고 등호는 $(4, 0)$에서만 성립하므로 $D'$에서의 답은 $(4, 0)$이다. $\tau(1, 1) = (2, 1)$과 다르다.

*(iv).* $M_1$과 $M_2$는 있다. $d < x$인 $x \in F^+_d$가 있으므로 $M_1 > d_1$, $M_2 > d_2$이다. $p_i(x) = \frac{x_i - d_i}{M_i - d_i}$라 하면 $F^+_d$에서 $0 \le p_i \le 1$이고, $p_1$과 $p_2$는 볼록 결합을 볼록 결합으로 보낸다. 곧 $p_i((1 - t)x + ty) = (1 - t)p_i(x) + tp_i(y)$이다. $K = \{x \in F^+_d : p_1(x) = p_2(x)\}$라 하자. 다음을 먼저 보인다.

(가) $x, y \in F^+_d$이고 $p_1(x) \ge p_2(x)$, $p_1(y) \le p_2(y)$이면, $x$와 $y$를 잇는 선분에 $K$의 점이 있다. $u = p_1(x) - p_2(x) \ge 0$, $v = p_2(y) - p_1(y) \ge 0$이라 하자. $u = 0$이면 $x$가 그런 점이다. $u > 0$이면 $t = \frac{u}{u + v}$에서 $(1 - t)u - tv = 0$이므로 $(1 - t)x + ty$가 그런 점이다.

첫째 성분이 $M_1$인 $x \in F^+_d$에서는 $p_1(x) = 1 \ge p_2(x)$이고, 둘째 성분이 $M_2$인 $y \in F^+_d$에서는 $p_2(y) = 1 \ge p_1(y)$이다. (가)에 의해 $K \ne \emptyset$이다. $K$는 $F^+_d$와 닫힌집합의 교집합이므로 콤팩트이고, $p_1$이 $K$에서 가장 큰 점이 있다. $K$의 점은 $p_1 = p_2$의 값으로 정해지므로 하나뿐이다.
- (Par): 답을 $z$, $q = p_1(z) = p_2(z)$라 하고 $x \in F$, $z < x$라 하자. $x \in F^+_d$이고 $p_1(x), p_2(x) > q$이다. $p_1(x) \ge p_2(x)$이면, 둘째 성분이 $M_2$인 $y \in F^+_d$에 대하여 $p_2(y) = 1 \ge p_2(x) > q$이다. (가)의 점 $k$는 $x$와 $y$의 볼록 결합이므로 $p_2(k) > q$이다. $k \in K$이므로 $q$가 가장 크다는 것과 어긋난다. $p_1(x) \le p_2(x)$이면 첫째 성분이 $M_1$인 점으로 똑같이 한다.
- (Sym): $\rho(F) = F$이고 $d_1 = d_2$이면 $\rho(F^+_d) = F^+_d$이므로 $M_1 = M_2$이다. $p_1(z) = p_2(z)$에서 $z_1 = z_2$이다.
- (Aff): $\tau(F)^+_{\tau(d)} = \tau(F^+_d)$에서 $i$번째 성분의 최댓값은 $a_iM_i + b_i$이므로, 옮긴 문제에서 $\tau(x)$의 비는 $\frac{a_i(x_i - d_i)}{a_i(M_i - d_i)} = p_i(x)$로 그대로이다.
- (IIA)는 깨진다: $D$에서는 $M_1 = M_2 = 2$이고 답은 $(1, 1)$이다. $D'' \subseteq D$이고 $(1, 1) \in D''$이지만, $D''$에서는 $M_1 = 2$, $M_2 = 1$이므로 $K$의 점은 $(2q, q)$ 꼴이고 $3q \le 2$이다. 답은 $\bigl(\frac{4}{3}, \frac{2}{3}\bigr)$이고 $(1, 1)$이 아니다.
:::

## 예시와 반례

:::example[한 삼각형에서 (2)의 증명 따라가기]
$F = \{x \in \mathbb{R}^2 : x \ge 0,\ x_1 + 2x_2 \le 4\}$이고 $d = 0$이면 $\operatorname{Nb}(F, 0) = (2, 1)$입니다. $\tau(x) = \bigl(\frac{x_1}{2}, x_2\bigr)$이면 $F' = \tau(F)$는 $x \ge 0$, $x_1 + x_2 \le 2$로 정한 삼각형입니다. $F'$의 좌표는 $0$과 $2$ 사이이므로 $r = 2$, $R = 4$로 잡을 수 있고, $G$는 $-4 \le x_1 + x_2 \le 2$, $|x_1 - x_2| \le 4$로 정한 직사각형입니다. 이 $F'$은 이미 대칭이므로 $G$를 거치지 않고 (Sym)과 (Par)만으로도 답 $(1, 1)$을 얻습니다.
:::

:::example[네 조건으로 정해지는 답이 규칙마다 다를 때]
$d = 0$이고 $F$가 $x \ge 0$, $x_1 + x_2 \le 2$, $x_2 \le 1$로 정한 사각형이면 내시 협상 해는 $(1, 1)$입니다. (3)의 규칙은 차례로 (i) $(0, 0)$, (ii) $(2, 0)$, (iii) $(1, 1)$, (iv) $\bigl(\frac{4}{3}, \frac{2}{3}\bigr)$를 줍니다. (iii)은 이 문제에서는 내시 협상 해와 같은 점을 줍니다. 규칙이 다르다는 것은 어느 한 문제에서 답이 다르다는 뜻이지 모든 문제에서 다르다는 뜻이 아닙니다.
:::

:::counterexample[답이 버려지는 경우의 (IIA)]
(IIA)의 가정에는 $g(G, d) \in F$가 있습니다. $d = 0$이고 $G$가 $x \ge 0$, $x_1 + x_2 \le 2$로 정한 삼각형, $F = \{x \in G : x_2 \le \frac{1}{2}\}$이면 $\operatorname{Nb}(G, 0) = (1, 1) \notin F$입니다. 이때 $\operatorname{Nb}(F, 0) = \bigl(\frac{3}{2}, \frac{1}{2}\bigr)$입니다. $F$의 점에서 $x_1x_2 \le (2 - x_2)x_2$이고, $0 \le x_2 \le \frac{1}{2}$에서 오른쪽은 $x_2 = \frac{1}{2}$일 때 가장 크기 때문입니다.
:::

## 확인 질문

:::check[(2)의 증명에서 $G$를 정할 때 $-R \le x_1 + x_2$라는 조건을 빼면 어디가 막힙니까?]
$G$가 유계가 아니게 됩니다. 모든 실수 $t \le 1$에서 $(t, t) \in G$이기 때문입니다. 그러면 $G$는 콤팩트가 아니고 $(G, 0)$은 협상 문제가 아니므로 $g(G, 0)$이 정해져 있지 않습니다.
:::

:::check[(Par)를 "$x \in F$이고 $g(F, d) \le x$이면 $x = g(F, d)$이다"로 바꾸어도 (1)과 (2)가 성립합니까?]
성립합니다. 바꾼 조건은 (Par)보다 강하므로 (2)는 그대로 따라 나옵니다. (1)에서는 내시 협상 해의 (3)이 바로 바꾼 조건입니다.
:::

:::check[(2)의 증명은 (Sym)을 어떤 협상 문제에 씁니까?]
$(G, 0)$ 꼴, 곧 $x_1 + x_2$와 $x_1 - x_2$의 범위로 정한 대칭인 직사각형에만 씁니다. (Par)도 이 문제에만 씁니다. 그래서 (Aff)와 (IIA)를 만족하고 (Sym)과 (Par)의 조건을 이 꼴의 문제에서만 만족하는 협상 규칙도 내시 협상 해뿐입니다.
:::
