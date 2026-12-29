---
title: 여집합으로 하는 단일연결의 판정
title_en: A Criterion for Simple Connectedness by the Complement
aliases: [여집합이 연결인 영역, 구멍이 없는 영역, 유계인 영역의 단일연결 판정, complement criterion, simply connected complement, domain without holes]
kind: theorem
field: complex-analysis
msc: ["30A05", "54D05", "55M25"]
level: undergrad
summary: 복소평면의 공집합이 아닌 영역 U 의 여집합에 유계인 성분이 없으면 U 는 단일연결이다. 거꾸로 U 가 단일연결이면 여집합에서 공집합이 아닌 유계인 닫힌 조각을 떼어 낼 수 없다. 특히 유계인 영역은 여집합이 연결일 때, 그리고 그때만 단일연결이다. 유계가 아닌 영역에서는 여집합이 연결인지만으로 판정할 수 없다.
requires: [complex-plane-as-metric-space, subspace-topology, connected-space, connected-component, zero-derivative-on-a-region, simply-connected-space, compact-metric-closed-and-bounded, homology-form-of-cauchy-theorem, characterizations-of-simply-connected-regions, path-in-the-complex-plane, continuous-logarithm, open-connected-sets-are-path-connected, locally-path-connected-space, distance-to-a-set, compact-subsets-of-complex-plane, pasting-lemma, continuity-of-complex-operations, complex-exponential-function, fundamental-group-of-circle, properties-of-winding-number, arcs-do-not-separate-the-plane, contractible-space]
proof: full
sources:
  - ref: lebl-guide-complex-analysis
    loc: "4.3절 Simply connected domains, Proposition 4.3.7 과 그 증명, 그 뒤의 문단 (pp.102–103), Exercise 4.3.1 (p.99), Exercise 4.3.4, 4.3.5, 4.3.10 (p.103)"
    checked: original
    note: "출처 Proposition 4.3.7 은 확장된 평면 ℂ∞ 에서의 여집합 ℂ∞ ∖ U 가 연결이면 영역 U 가 단일연결이라는 진술이고, 감는 수가 연결집합에서 상수라는 것으로 증명한다. 이 항목의 (1)은 ∞ 를 쓰지 않고 ℂ − U 에 유계인 성분이 없다는 조건으로 진술하며 증명의 생각은 같다. 출처의 단일연결은 모든 사이클이 여집합의 점을 감지 않는다는 뜻(Definition 4.3.1)이고 이 항목의 단일연결은 기본군으로 정한 것이다. 출처는 뒤의 문단에서 ℂ ∖ {0} 을 들어 ℂ 가 아니라 ℂ∞ 에서의 여집합이어야 한다고 적으며, 반례 '한 점을 뺀 평면'이 같은 예이다. Exercise 4.3.1 의 b)는 0 을 뺀 평면이 단일연결이 아님을 보이는 문제이다. Exercise 4.3.4 는 원이 U 에 들고 그 안에 U 밖의 점이 있으면 U 가 단일연결이 아니라는 것, Exercise 4.3.5 는 공집합이 아닌 콤팩트 집합의 여집합의 유계가 아닌 성분이 단일연결이 아니라는 것으로 이 항목의 (2)의 마지막 문장과 이어진다. Exercise 4.3.10 은 여집합의 성분이 무한히 많은 단일연결 영역을 찾는 문제로 예시 '가로로 놓인 띠'와 이어진다."
  - ref: lebl-guide-complex-analysis
    loc: "6.3절 Riemann mapping theorem, Theorem 6.3.8 과 그 증명 (p.163), Lemma 6.3.7 (p.160), Exercise 6.3.16 의 a) (p.164); 9.3절, Corollary 9.3.6 과 그 증명 (pp.215–216)"
    checked: original
    note: "출처 Theorem 6.3.8 은 ℂ∞ ∖ U 가 연결인 것과 U 가 단일연결인 것이 같다는 진술이다. 역방향은 여집합을 두 닫힌집합 S, K 로 나누고 콤팩트 집합 K 의 모든 점을 한 번 감는 사이클(Lemma 6.3.7)을 U 안에 만들어 증명한다. 이 항목의 (2)는 같은 방향을 사이클을 만들지 않고, U 위의 z − a 의 연속 로그를 조각 P 가까이에서만 써서 평면 전체의 0 이 아닌 연속함수를 만드는 길로 증명한다. Exercise 6.3.16 의 a)는 단일연결이 아닌 영역에서 감는 수가 1 인 여집합의 점과 사이클을 찾게 하는 문제이다. Corollary 9.3.6 의 증명도 여집합을 유계인 닫힌 조각과 나머지로 나누어 모순을 얻는다."
  - ref: isabelle-hol-complex-analysis
    loc: "simply_connected_eq_unbounded_complement_components, Riemann_Mapping.thy:1151–1161; simply_connected_iff_simple, Riemann_Mapping.thy:1175–1185"
    checked: original
    note: "출처의 앞의 것은 열린집합 S 가 단일연결인 것은 S 가 연결이고 여집합의 모든 성분이 유계가 아닌 것과 같다는 진술이고, 뒤의 것은 유계인 열린집합 S 가 단일연결인 것은 S 와 S 의 여집합이 둘 다 연결인 것과 같다는 진술이다. 이 항목의 (3)은 뒤의 것을 공집합이 아닌 유계인 영역에 쓴 것과 같은 내용이다. 이 항목의 (2)는 유계인 성분 대신 떼어 낼 수 있는 유계인 닫힌 조각으로 진술한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]의 거리위상을, 그 부분집합에는 [[subspace-topology|부분공간 위상]]을 준다. 연결 부분집합은 [[connected-space|연결공간]], 연결 성분은 [[connected-component|연결 성분]], 영역은 [[zero-derivative-on-a-region|영역과 도함수가 0 인 함수]], 단일연결은 [[simply-connected-space|단일연결 공간]], 유계는 [[compact-metric-closed-and-bounded|거리공간의 유계와 콤팩트]]의 것이다.

$U$는 $\mathbb{C}$의 공집합이 아닌 영역이라 하자. $\mathbb{C} - U$는 닫힌집합이고, 부분공간 $\mathbb{C} - U$의 연결 성분을 $\mathbb{C} - U$의 성분이라 한다. $U = \mathbb{C}$이면 성분이 없다.

1. (여집합에 유계인 성분이 없으면) $\mathbb{C} - U$의 성분 가운데 유계인 것이 없으면 $U$는 단일연결이다.
2. (단일연결이면) $U$가 단일연결이면, $\mathbb{C} - U = P \cup Q$, $P \cap Q = \emptyset$이고 $P$가 공집합이 아니며 유계인 $\mathbb{C}$의 닫힌집합 $P$, $Q$는 없다. $Q = \emptyset$인 경우도 없다. 특히 $\mathbb{C} - U$가 공집합이 아니고 유계이면 $U$는 단일연결이 아니다.
3. (유계인 영역) $U$가 유계이면, $U$가 단일연결인 것은 정확히 $\mathbb{C} - U$가 연결일 때이다.
:::

:::english
The set $\mathbb{C}$ carries the metric topology of the entry on the complex plane as a metric space, and its subsets carry the subspace topology. Connected subsets, connected components, regions, simple connectedness and boundedness are as in their entries.

Let $U$ be a nonempty region in $\mathbb{C}$. The set $\mathbb{C} - U$ is closed, and the connected components of the subspace $\mathbb{C} - U$ are called the components of $\mathbb{C} - U$. If $U = \mathbb{C}$, there are none.

1. (No bounded component in the complement) If no component of $\mathbb{C} - U$ is bounded, then $U$ is simply connected.
2. (If simply connected) If $U$ is simply connected, there are no closed sets $P$, $Q$ in $\mathbb{C}$ with $\mathbb{C} - U = P \cup Q$ and $P \cap Q = \emptyset$ such that $P$ is nonempty and bounded. The case $Q = \emptyset$ is excluded as well. In particular, if $\mathbb{C} - U$ is nonempty and bounded, then $U$ is not simply connected.
3. (Bounded regions) If $U$ is bounded, then $U$ is simply connected if and only if $\mathbb{C} - U$ is connected.
:::

## 직관

단일연결이라는 말을 흔히 "구멍이 없다"로 풀어 말합니다. 구멍은 영역이 둘러싼 빈 곳입니다. 이 정리는 구멍을 여집합의 말로 바꿉니다. 여집합의 조각 가운데 유계인 것이 구멍이고, 끝없이 뻗어 나가는 조각은 구멍이 아닙니다.

(1)의 까닭은 감는 수입니다. 영역 안의 닫힌 경로열이 여집합의 점 $a$를 감는 횟수는, $a$가 여집합의 한 성분 안에서 움직이는 동안 바뀌지 않습니다. 그 성분이 유계가 아니면 $a$를 아주 멀리 보낼 수 있고, 먼 점은 한 번도 감기지 않습니다.

(2)는 거꾸로 구멍 $P$가 있으면 $P$의 점 $a$를 감는 데에 걸림돌이 있음을 보입니다. 단일연결인 영역에서는 $z - a$의 연속 로그가 있습니다. 이것으로 구멍 가까이에서만 함수 $z - a$를 상수 $1$로 바꿔 놓으면, 평면 전체에서 $0$이 되지 않으면서 멀리서는 $z - a$와 같은 함수가 생깁니다. 그런 함수는 큰 원을 따라 한 바퀴 돌 수 없습니다.

## 증명

:::idea
(1)은 [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 가정을 확인하는 일입니다. 여집합의 점마다 감는 수가 $0$이면 모든 정칙함수의 적분이 $0$이고, 이것은 단일연결과 같은 말입니다. (2)는 $z - a$의 연속 로그 $g$에 "$P$ 가까이에서 $1$, 조금 떨어지면 $0$"인 함수 $\eta$를 곱해 $(z - a)\exp(-\eta g)$를 만들고 큰 원에서 감는 수를 셉니다. (3)은 원판의 바깥이 연결이라는 것으로 (1)과 (2)에서 얻습니다.
:::

:::hint
$\Gamma$가 $U$ 안의 닫힌 경로열이고 $a \notin U$일 때, $a$를 포함하는 여집합의 성분에 $\Gamma$의 모든 점보다 절댓값이 큰 점이 있습니까?
:::

:::hint
$\eta$의 값이 $1$인 곳에서 $(z - a)\exp(-\eta(z)g(z))$는 얼마입니까? $\eta$의 값이 $0$인 곳에서는 얼마입니까?
:::

:::proof
**(1).** $f : U \to \mathbb{C}$가 정칙함수이고 $\Gamma$가 상 $K$가 $U$의 부분집합인 [[path-in-the-complex-plane|닫힌 경로열]]이라 하자. $a \in \mathbb{C} - U$이면 $a \notin K$이다. $D$를 $a$를 포함하는 $\mathbb{C} - U$의 성분이라 하자. [[homology-form-of-cauchy-theorem|감는 수로 쓴 코시 정리]]의 (2)의 (ii)에 의해 모든 $z \in K$에서 $|z| \le M$인 실수 $M$이 있다. $D$는 유계가 아니므로 $M < |b|$인 $b \in D$가 있고, 같은 (ii)에 의해 $W(\Gamma, b) = 0$이다. $D$는 $K$와 만나지 않는 연결집합이므로 그 항목의 (2)의 (i)에 의해 $W(\Gamma, a) = W(\Gamma, b) = 0$이다.

$a$는 $\mathbb{C} - U$의 아무 점이므로 그 항목의 (4)에 의해 $\int_\Gamma f = 0$이다. $U$는 공집합이 아닌 영역이므로 [[characterizations-of-simply-connected-regions|단일연결 영역의 특징짓기]]의 (1)에서 (다)가 (가)를 주고, $U$는 단일연결이다.

**(2).** $U$가 단일연결이고 그런 $P$, $Q$가 있다고 하자. $a \in P$를 잡는다. $U$는 열린집합이므로 [[open-connected-sets-are-path-connected|열린 연결집합과 경로연결]]의 (4)와 [[locally-path-connected-space|국소 경로연결 공간]]의 (3)에 의해 국소 경로연결이다. $a \notin U$이므로 $U$ 위의 함수 $z - a$는 $0$을 값으로 갖지 않고, [[continuous-logarithm|연속 로그]]의 (6)의 (ii)에 의해 연속 로그 $g : U \to \mathbb{C}$를 갖는다.

**조각에서 떨어진 거리.** $P$는 닫혀 있고 유계이므로 [[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (1)에 의해 콤팩트이다. 실수 $\delta > 0$이 있어 모든 $z \in Q$에서 $\delta \le \operatorname{dist}(z, P)$이다. 실제로 $Q = \emptyset$이면 $\delta = 1$로 둔다. $Q \ne \emptyset$이면 [[distance-to-a-set|점과 집합 사이의 거리]]의 (3)과 (5)에 의해 $\operatorname{dist}(w, Q)$는 $w \in P$에서 연속이고 양수이므로, 콤팩트 집합 $P$에서의 최솟값([[compact-subsets-of-complex-plane|복소평면의 콤팩트 집합]]의 (4)의 (i))을 $\delta$로 두면 모든 $w \in P$와 $z \in Q$에서 $\delta \le |w - z|$이다.

$z \in \mathbb{C}$에서
$$
\begin{aligned}
&\eta(z) = \max\bigl(0, \\
&\quad \min(1,\ 2 - \tfrac{3}{\delta}\operatorname{dist}(z, P))\bigr)
\end{aligned}
$$
로 둔다. $\eta : \mathbb{C} \to [0, 1]$은 연속이고, $\operatorname{dist}(z, P) \le \delta/3$이면 $\eta(z) = 1$, $2\delta/3 \le \operatorname{dist}(z, P)$이면 $\eta(z) = 0$이다.

**평면 전체의 함수.** $\Phi : \mathbb{C} \to \mathbb{C}$를
$$
\begin{aligned}
\Phi(z) &= (z - a)\exp(-\eta(z)g(z)) \\
&\qquad (z \in U), \\
\Phi(z) &= 1 \quad (z \in P), \\
\Phi(z) &= z - a \quad (z \in Q)
\end{aligned}
$$
로 정한다. $\mathbb{C}$는 서로소인 $U$, $P$, $Q$의 합집합이므로 $\Phi$는 함수이다. $a \in P$이므로 $\Phi$는 $U$에서도 $Q$에서도 $0$을 값으로 갖지 않는다.

$\Phi$는 연속이다. 다음 세 열린집합의 합집합이 $\mathbb{C}$이고 $\Phi$는 각각에서 연속이기 때문이다([[pasting-lemma|붙이기 보조정리]]의 (2)).
- $U$에서는 [[complex-exponential-function|복소 지수함수]]가 연속이므로 [[continuity-of-complex-operations|복소수 연산의 연속]]에 의해 연속이다.
- $N_1 = \{z : \operatorname{dist}(z, P) < \delta/3\}$은 $P$를 포함하고 $Q$와 만나지 않는다. $z \in N_1 \cap U$이면 $\eta(z) = 1$이고 $\exp(g(z)) = z - a$이므로 $\Phi(z) = 1$이다. 따라서 $N_1$에서 $\Phi$는 상수 $1$이다.
- $N_2 = \{z : 2\delta/3 < \operatorname{dist}(z, P)\}$는 $Q$를 포함하고 $P$와 만나지 않는다. $z \in N_2 \cap U$이면 $\eta(z) = 0$이다. 따라서 $N_2$에서 $\Phi(z) = z - a$이다.

**큰 원.** $P \subseteq C(a, \rho)$인 실수 $\rho > 0$이 있다. $R = \rho + \delta$로 두면 $|z - a| = R$인 $z$는 모든 $w \in P$에서 $|z - w| \ge R - \rho = \delta$이므로 $N_2$에 든다. [[fundamental-group-of-circle|원의 기본군]]의 $\eta_1$에 대하여 $c = a + R\eta_1$이라 하면 $\Phi \circ c = R\eta_1$이고, [[properties-of-winding-number|감는 수의 성질]]의 (5)의 (ii)에 의해 $W(\Phi \circ c, 0) = 1$이다. 그런데 $\Phi$는 $\mathbb{C}$에서 $0$을 값으로 갖지 않는 연속함수이므로 [[continuous-logarithm|연속 로그]]의 (6)에 의해 연속 로그를 갖고, 그 항목의 (7)의 (i)에 의해 $W(\Phi \circ c, 0) = 0$이다. 이것은 모순이다.

마지막 문장은 $P = \mathbb{C} - U$, $Q = \emptyset$으로 둔 경우이다.

**(3).** $U$가 유계라 하자. $\mathbb{C} - U$는 유계가 아니다. 유계이면 $\mathbb{C} = U \cup (\mathbb{C} - U)$가 유계가 되기 때문이다.

$\mathbb{C} - U$가 연결이면 그 성분은 $\mathbb{C} - U$ 하나뿐이고([[connected-component|연결 성분]]의 (7)) 유계가 아니다. (1)에 의해 $U$는 단일연결이다.

$\mathbb{C} - U$가 연결이 아니라고 하자. [[connected-space|연결공간]]의 (1)에 의해 $\mathbb{C} - U$에서 닫힌집합이고 공집합이 아니며 서로소인 $F_1$, $F_2$가 있어 $\mathbb{C} - U = F_1 \cup F_2$이다. $\mathbb{C} - U$는 $\mathbb{C}$의 닫힌집합이므로 $F_1$과 $F_2$는 $\mathbb{C}$의 닫힌집합이다([[subspace-topology|부분공간 위상]]의 (3)의 (iii)). $U \subseteq C(0, R)$인 실수 $R > 0$을 잡는다. $C(0, R)$은 콤팩트하고 [[contractible-space|축약가능]]하므로([[contractible-space]]의 (6)의 (iii)) [[arcs-do-not-separate-the-plane|단순 호는 평면을 나누지 않는다]]의 (2)에 의해 $\mathbb{C} - C(0, R)$은 연결이다. 이 집합은 $\mathbb{C} - U$에 포함되므로 $F_1$이나 $F_2$ 가운데 하나에 포함된다([[connected-space|연결공간]]의 (1)과 (4)의 (ii)). 그것을 $Q$, 다른 하나를 $P$라 하면 $P \subseteq C(0, R)$은 공집합이 아니고 유계이다. (2)에 의해 $U$는 단일연결이 아니다.
:::

## 예시와 반례

:::example[가로로 놓인 띠]
$U = \{z : 0 < \operatorname{Im} z < 1\}$의 여집합은 $\{z : \operatorname{Im} z \le 0\}$과 $\{z : 1 \le \operatorname{Im} z\}$의 합집합이고, 이 둘이 여집합의 성분입니다. 둘 다 유계가 아니므로 (1)에 의해 $U$는 단일연결입니다. 여집합은 연결이 아닙니다. 그러므로 (3)에서 "$U$가 유계이면"이라는 가정은 뺄 수 없습니다.
:::

:::counterexample[한 점을 뺀 평면]
$U = \mathbb{C} - \{0\}$의 여집합 $\{0\}$은 연결이지만 $U$는 단일연결이 아닙니다. (2)에 $P = \{0\}$, $Q = \emptyset$을 넣은 경우입니다. 유계가 아닌 영역에서는 여집합이 연결이라는 것이 단일연결을 보장하지 않습니다.
:::

:::example[원환]
$U = \{z : 1 < |z| < 2\}$의 여집합은 유계인 $C(0, 1)$과 유계가 아닌 $\{z : 2 \le |z|\}$로 나뉩니다. $U$는 유계인 영역이고 여집합이 연결이 아니므로 (3)에 의해 단일연결이 아닙니다.
:::

## 확인 질문

:::check[$U = B(0, 1) - \{x \in \mathbb{R} : 0 \le x < 1\}$은 단일연결인가?]
그렇습니다. $U$의 점 $z$와 $-\tfrac{1}{2}$을 잇는 선분은 뺀 선분을 지나지 않습니다. 지난다면 $z$가 $0$ 이상인 실수여야 하기 때문입니다. 따라서 $U$는 공집합이 아닌 영역이고 유계입니다. 여집합은 $\{z : 1 \le |z|\}$와 $\{x \in \mathbb{R} : 0 \le x \le 1\}$의 합집합입니다. 두 연결집합이 점 $1$을 함께하므로 여집합은 연결이고, (3)을 쓸 수 있습니다.
:::

:::check[(2)의 증명에서 $U$가 단일연결이라는 가정은 어디에 쓰였는가?]
$z - a$의 연속 로그 $g$가 $U$ 전체에 있다는 데에 쓰였습니다. $U = \{z : 1 < |z| < 2\}$이고 $a = 0$이면 $U$ 위의 $z$에는 연속 로그가 없습니다. $U$ 안의 원 $|z| = \tfrac{3}{2}$을 따라 한 바퀴 도는 닫힌 연속 경로의 감는 수가 $1$이기 때문입니다. 그래서 $\Phi$를 만드는 첫 단계가 되지 않습니다.
:::
