---
title: 푸앵카레–벤딕손 정리
title_en: The Poincaré–Bendixson Theorem
aliases: [푸앵카레 벤딕손 정리, 평형점이 없는 ω-극한집합, 주기해의 존재, 주기해의 궤도의 안쪽, Poincaré–Bendixson theorem, periodic orbit in a limit set, planar limit set without equilibria, minimal set]
kind: theorem
field: dynamical-systems
msc: ["37E35", "34C05", "34C25"]
level: undergrad
proof: full
summary: "평면의 자율 연립 방정식에서, 콤팩트 집합에 머무는 해의 ω-극한집합에 평형점이 없으면 그 집합은 주기해의 궤도이다. ω-극한집합이 주기해의 궤도를 품으면 그 궤도와 같고, 해가 자기 ω-극한집합의 점을 지나면 평형점이거나 주기해이다. 주기해의 궤도는 단순 닫힌 곡선이고, 그 안쪽과 바깥쪽은 서로 섞이지 않는다."
requires: [set, subset, set-operations, function, injective-surjective-bijective, order-properties-of-reals, absolute-value, sqrt2-is-irrational, derivative-and-monotonicity, real-function-space, norm-in-inner-product-space, cauchy-schwarz-inequality, open-set-in-metric-space, closed-set, interior-and-closure, metric-space-is-hausdorff, compact-space, compact-metric-closed-and-bounded, connected-space, subspace-topology, simple-closed-curve, periodic-curve, jordan-curve-theorem, plane-and-complex-plane, cosine-and-sine, periodicity-of-trigonometric-functions, equilibrium-and-stability, flow-of-an-autonomous-system, flow-examples, limit-cycle-example, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, transversal-segment, monotone-crossings]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Corollary 7.11, Corollary 7.12, Lemma 7.13, Lemma 7.14 와 그 증명 (p.222), Lemma 7.17 의 증명 (p.226); 7.3절 Problem 7.9, Problem 7.13 (p.227); 6.3절 Orbits and invariant sets, 궤도의 분류 (p.192), minimal 의 설명 (p.195)"
    checked: original
    note: "출처 Lemma 7.13(푸앵카레–벤딕손 정리)은 ω±(x) 가 공집합이 아니고 콤팩트이며 평형점을 품지 않으면 주기해의 궤도라는 것이다((1), (5)). Lemma 7.14 는 ω±(x) 가 연결이고 주기해의 궤도를 품으면 그 궤도와 같다는 것((2)), Corollary 7.11 은 ω±(x) 가 x 의 같은 쪽 궤도와 만나면 x 의 해가 되풀이한다는 것((4)), Corollary 7.12 는 극소인 콤팩트 불변집합이 주기해의 궤도라는 것이다((6)). 출처는 6.3절에서 평형점도 periodic point 로 부르고, 이 항목은 평형점을 따로 적는다. 이 항목은 해가 콤팩트 집합에 머문다는 것을 가정으로 하고, ω-극한집합이 공집합이 아니고 콤팩트이며 연결이라는 것은 동역학계 입문에서 가져온다. 출처의 증명은 횡단 호 위에서 z 로 다가가는 점의 열을 고르고 그 열이 상수임을 보인다. 이 항목은 지나는 두 시각만 쓴다. (2)는 출처와 같은 발상이고, 궤도가 ω-극한집합 안에서 열려 있다는 것으로 적었다. (3)은 출처의 Lemma 7.13 과 일반형(Theorem 7.16)의 두 증명에 함께 나오는 논법을 진술로 뽑은 것이다. 출처 Lemma 7.17 의 증명은 주기해의 궤도의 안쪽에서 출발한 해가 궤도를 건너지 못하므로 안쪽이 불변이라고 적는다((7)). 출처 Problem 7.9 는 ℝ¹ 에서의 푸앵카레–벤딕손 정리를 찾으라는 문제이고, Problem 7.13 은 ω+(x) ∩ ω−(x) 가 평형점이 아닌 점을 품으면 x 의 해가 되풀이한다는 것이다. 출처 p.195 는 3차원 이상에서는 궤도가 콤팩트 초곡면에서 조밀할 수 있다고 적는다. 반례 '네 변수에서 되풀이하지 않는 해'가 평면이 아닌 곳에서 (1)의 결론이 깨지는 예이다."
  - ref: afp-poincare-bendixson
    loc: "poincare_bendixson, Poincare_Bendixson.thy:2558–2563; periodic_imp_ω_limit_set, Poincare_Bendixson.thy:2327–2332; ω_limit_point_ω_limit_set_regular_imp_periodic, Poincare_Bendixson.thy:2480–2485; cx, cy, trapC, Examples.thy:14–15, 52"
    checked: original
    note: "이 원본의 poincare_bendixson 은 해가 정의역의 콤팩트 부분집합 K 에 갇히고 ω-극한집합에 평형점이 없으면 그 집합이 주기 궤도라는 것이고((1)), periodic_imp_ω_limit_set 은 (2), ω_limit_point_ω_limit_set_regular_imp_periodic 은 (3)이다. 셋 다 이 항목처럼 콤팩트 집합 K 에 갇힌다는 가정으로 진술한다. 예시 '식을 쓰지 않고 찾는 주기해'의 방정식은 Examples.thy 의 첫 예와 같고, 해를 고리에 가둔 뒤 정리를 쓰는 방법도 같다. 고리의 두 반지름은 다르다."
  - ref: lebl-diffyqs
    loc: "8.4절 Limit cycles, Theorem 8.4.1 과 그 뒤 (p.374), 닫힌 궤도의 안쪽에 관한 문단 (p.375); 8.4.1소절 Exercises, Exercise 8.4.4 (p.377). 쪽수는 version 6.12 의 PDF"
    checked: original
    note: "출처 Theorem 8.4.1 은 임계점이 없는 유계 닫힌 영역에 어떤 시각부터 계속 머무는 해는 주기함수이거나 그 영역 안의 주기해로 다가간다고 증명 없이 진술한다((1)). 출처는 이 정리가 2차원에서만 성립한다고 덧붙인다. 닫힌 궤도의 안쪽에서 출발한 해가 모든 시각에서 있고 안쪽에 머문다는 문단은 (7)의 (ii)에 해당한다. Exercise 8.4.4 는 x′ = x, y′ = y 에 이 정리를 쓸 수 없는 까닭을 묻는다. 반례 '갇히지 않은 해'도 해가 유계가 아니어서 정리를 쓰지 못하는 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$와 평형점은 그 항목의 것이다. 궤도와 주기해는 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], 불변집합은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]]의 것이다. $\mathbb{R}^2$의 부분집합 $O$가 **주기해의 궤도**라는 것은 $\varphi_y$가 주기해이고 $y$의 궤도가 $O$인 $y \in U$가 있다는 뜻이다.

$-f$도 같은 가정을 만족하고, $x' = -f(x)$의 $x$에서 출발한 최대 해는 $-t \in I_x$인 $t$에서의 값이 $\varphi_x(-t)$인 함수이다([[flow-of-an-autonomous-system|자율 연립 방정식의 흐름]]의 (6)). $0$ 이하인 모든 실수가 $I_x$에 들 때, 이 방정식에 대한 $x$의 ω-극한집합을 $\omega_{-f}(x)$로 쓴다. 이것은 시각을 거꾸로 돌릴 때 해가 되풀이해 다가가는 점 전체이다.

(1)–(3)에서 $K$는 $U$의 콤팩트 부분집합이고 $x \in U$, $t_1 \in I_x$, $0 \le t_1$이며, $t_1 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. 그러면 [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]에 의해 $\omega = \omega_f(x)$가 정의되고, $\omega$는 공집합이 아니며 콤팩트하고 연결이고 $\omega \subseteq K$이다.

1. (푸앵카레–벤딕손 정리) $\omega$에 평형점이 없으면 $\omega$는 주기해의 궤도이다. 이때 모든 $y \in \omega$에서 $\varphi_y$는 주기해이고 $y$의 궤도는 $\omega$이다.
2. (주기해의 궤도를 품으면) $O$가 주기해의 궤도이고 $O \subseteq \omega$이면 $\omega = O$이다.
3. ($\omega$의 점에서 출발한 해) $y \in \omega$이면 $I_y = \mathbb{R}$이고, $\omega_f(y)$와 $\omega_{-f}(y)$는 공집합이 아니며 $\omega$에 포함된다. 둘 가운데 하나라도 평형점이 아닌 점을 품으면 $\varphi_y$는 주기해이고 $\omega$는 $y$의 궤도이다.

아래에서는 위의 $K$를 가정하지 않는다.

4. (제 ω-극한집합을 지나는 해) $x \in U$이고 $0$ 이상인 모든 실수가 $I_x$에 든다고 하자. $x$의 궤도가 $\omega_f(x)$와 만나면 $x$는 평형점이거나 $\varphi_x$는 주기해이다.
5. (시각 뒤집기) $K$가 $U$의 콤팩트 부분집합이고 $x \in U$, $t_1 \in I_x$, $t_1 \le 0$이며, $t \le t_1$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$라 하자. 그러면 $\omega_{-f}(x)$가 정의되고, (1)–(3)은 $\omega = \omega_{-f}(x)$로 두어도 성립한다. 여기서 평형점과 주기해는 모두 $x' = f(x)$의 것이다.
6. (더 작은 불변집합을 품지 않는 집합) $M$이 $U$의 공집합이 아닌 콤팩트 부분집합이고 불변이라 하자. 다음 둘은 서로 같은 말이다.
   - (가) $M$의 부분집합 가운데 공집합이 아니고 $\mathbb{R}^2$에서 닫힌집합이며 불변인 것은 $M$뿐이다.
   - (나) $M = \{p\}$인 평형점 $p$가 있거나, $M$은 주기해의 궤도이다.
7. (주기해의 궤도의 안쪽과 바깥쪽) $O$가 주기해의 궤도라 하자.
   - (i) $O$는 $\mathbb{R}^2$의 [[simple-closed-curve|단순 닫힌 곡선]]이고, $\operatorname{ins}(O) \cap U$와 $\operatorname{outs}(O) \cap U$([[jordan-curve-theorem|조르당 곡선 정리]]의 (7))는 불변집합이다.
   - (ii) $\operatorname{ins}(O) \subseteq U$이면 $\operatorname{ins}(O) \cup O$는 $U$의 콤팩트 부분집합이고 불변이며, 그 모든 점 $y$에서 $I_y = \mathbb{R}$이다.
:::

:::english
$U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$ and equilibrium points are those of that entry. Orbits and periodic solutions, invariant sets, and $\omega_f(x)$ are those of the entries on orbits, on invariant sets and on the ω-limit set. A subset $O$ of $\mathbb{R}^2$ is **the orbit of a periodic solution** when there is $y \in U$ such that $\varphi_y$ is a periodic solution and the orbit of $y$ is $O$.

$-f$ satisfies the same assumption, and the maximal solution of $x' = -f(x)$ starting at $x$ is the function whose value at $t$ with $-t \in I_x$ is $\varphi_x(-t)$ ((6) of the entry on the flow). When every real number that is at most $0$ belongs to $I_x$, we write $\omega_{-f}(x)$ for the ω-limit set of $x$ for this equation. It consists of the points that the solution approaches again and again when time is run backwards.

In (1)–(3), let $K$ be a compact subset of $U$, let $x \in U$, $t_1 \in I_x$ and $0 \le t_1$, and suppose that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t_1 \le t$. Then, by the entry on the ω-limit set of a solution that stays in a compact set, $\omega = \omega_f(x)$ is defined, and $\omega$ is nonempty, compact and connected, and $\omega \subseteq K$.

1. (The Poincaré–Bendixson theorem) If $\omega$ contains no equilibrium point, then $\omega$ is the orbit of a periodic solution. In this case, for every $y \in \omega$, $\varphi_y$ is a periodic solution and the orbit of $y$ is $\omega$.
2. (When it contains the orbit of a periodic solution) If $O$ is the orbit of a periodic solution and $O \subseteq \omega$, then $\omega = O$.
3. (Solutions starting at points of $\omega$) If $y \in \omega$, then $I_y = \mathbb{R}$, and $\omega_f(y)$ and $\omega_{-f}(y)$ are nonempty and contained in $\omega$. If at least one of the two contains a point that is not an equilibrium point, then $\varphi_y$ is a periodic solution and $\omega$ is the orbit of $y$.

Below, the $K$ above is not assumed.

4. (A solution that passes through its own ω-limit set) Let $x \in U$ and suppose that every real number that is at least $0$ belongs to $I_x$. If the orbit of $x$ meets $\omega_f(x)$, then $x$ is an equilibrium point or $\varphi_x$ is a periodic solution.
5. (Reversal of time) Let $K$ be a compact subset of $U$, let $x \in U$, $t_1 \in I_x$ and $t_1 \le 0$, and suppose that $\varphi_x(t) \in K$ for all $t \in I_x$ with $t \le t_1$. Then $\omega_{-f}(x)$ is defined, and (1)–(3) hold with $\omega = \omega_{-f}(x)$. Here equilibrium points and periodic solutions are all those of $x' = f(x)$.
6. (Sets that contain no smaller invariant set) Let $M$ be a nonempty compact subset of $U$ that is invariant. The following two are equivalent.
   - (a) $M$ is the only subset of $M$ that is nonempty, closed in $\mathbb{R}^2$ and invariant.
   - (b) There is an equilibrium point $p$ with $M = \{p\}$, or $M$ is the orbit of a periodic solution.
7. (The inside and the outside of the orbit of a periodic solution) Let $O$ be the orbit of a periodic solution.
   - (i) $O$ is a simple closed curve in $\mathbb{R}^2$, and $\operatorname{ins}(O) \cap U$ and $\operatorname{outs}(O) \cap U$ ((7) of the Jordan curve theorem) are invariant sets.
   - (ii) If $\operatorname{ins}(O) \subseteq U$, then $\operatorname{ins}(O) \cup O$ is a compact subset of $U$ and is invariant, and $I_y = \mathbb{R}$ for each of its points $y$.
:::

## 직관

콤팩트 집합에 갇힌 해는 어딘가에 끝없이 되돌아옵니다. 되돌아오는 곳 $\omega$에 멈춰 있는 점이 하나도 없다면, $\omega$의 점 $y$에서 출발한 해도 $\omega$ 안에서 계속 움직이고, 그 해 역시 어떤 점 $z$ 가까이로 되풀이해 돌아옵니다. $z$에 줄(횡단 선분)을 하나 쳐 두면 $y$의 해는 그 줄을 적어도 두 번 지납니다.

그런데 $y$의 해는 $\omega$ 안에만 있고, $\omega$는 줄과 많아야 한 점에서 만납니다. 그러니 두 번 모두 같은 점을 지난 것이고, 같은 점을 두 번 지난 해는 되풀이합니다. 이것이 (3)이고, 정리 (1)은 여기에서 바로 나옵니다.

평면이라는 것은 "$\omega$는 줄과 많아야 한 점에서 만난다"는 대목에 들어 있습니다. 그 대목의 증명이 조르당 곡선 정리를 씁니다. 차원이 높아지면 이 결론은 성립하지 않을 수 있고, 아래의 반례가 $\mathbb{R}^4$에서 그런 해를 보입니다.

이 정리의 쓸모는 해의 식을 구하지 않고도 주기해가 있다는 것을 알려 주는 데 있습니다. 해를 콤팩트 집합 안에 가두고 그 안에 평형점이 없다는 것만 확인하면 됩니다. (7)은 주기해가 있을 때 그 궤도가 울타리 노릇을 한다는 말입니다. 안에서 출발한 해는 바깥으로 나가지 못하고 바깥의 해는 들어오지 못합니다.

:::figure{name="poincare-bendixson-theorem" alt="원점을 둘러싼 초록 띠 K 안에서, 안쪽 경계에서 출발한 파란 해가 시계 반대 방향으로 돌며 주황 단위원으로 감겨 간다. 해가 가로 선분을 지나는 점들이 단위원 쪽으로 차례로 나아간다."}
$\lambda > 0$일 때 $f(x) = \lambda(1 - \lVert x \rVert^2)x + Jx$, $Jx = (-x_2, x_1)$의 해를 여덟 바퀴까지 그렸습니다. $\lambda = 1$이 아래 예시의 방정식입니다. 두 경계의 화살표가 모두 안쪽을 향하므로 해는 $K = \{z : \tfrac{1}{4} \le \lVert z \rVert^2 \le \tfrac{7}{4}\}$에 갇히고, $K$에는 평형점이 없습니다. 출발점 $(a, 0)$을 단위원의 안이나 밖으로 옮겨도 가로로 놓인 횡단 선분에 도착하는 점은 한쪽으로만 나아가고, $\omega = \omega_f(x)$는 단위원입니다.
:::

## 증명

:::idea
모든 것은 "$\omega$는 횡단 선분과 많아야 한 점에서 만난다"와 "$\omega$는 불변이다"를 함께 쓰는 데서 나온다. $\omega$ 안의 해가 횡단 선분을 두 번 지나면 두 번 모두 같은 점이다((3)). $\omega$ 안의 주기해의 궤도 가까이에 있는 $\omega$의 점은 곧 횡단 선분을 지나는데, 지나는 점이 그 궤도의 점이므로 자신도 그 궤도에 있다. 그래서 궤도는 $\omega$ 안에서 열려 있고 닫혀 있으며, $\omega$가 연결이므로 전부이다((2)).
:::

:::hint
$y \in \omega$라 하자. $\omega_f(y)$는 공집합이 아니고 $\omega$에 포함된다. 거기에서 평형점이 아닌 점 $z$를 잡고 $z$를 중심으로 하는 횡단 선분을 생각한다.
:::

:::hint
(4)에서 $\varphi_x$가 단사라고 하면 지나는 자리는 한쪽으로만 움직인다. 이미 지난 점 $z$에서 멀어지기만 하는 해가 $z$에 다시 얼마든지 가까이 올 수 있는가?
:::

:::proof
"횡단 (n)"은 [[transversal-segment|횡단 선분]], "차례 (n)"은 [[monotone-crossings|횡단 선분을 지나는 차례]], "궤도 (n)"은 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]], "극한 (n)"은 [[omega-limit-set|ω-극한집합]]의 번호이다. 횡단 선분의 중심의 자리는 $0$이다.

(1)–(3)의 $\omega$는 극한 (3)에 의해 불변이고 콤팩트이므로, [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]]의 (4)에 의해 모든 $y \in \omega$에서 $I_y = \mathbb{R}$이고 모든 실수 $t$에서 $\varphi_y(t) \in \omega$이다.

**(2)** $O$는 궤도 (5)의 (ii)에 의해 콤팩트이므로 닫힌집합이고([[compact-metric-closed-and-bounded|거리공간의 콤팩트 집합은 닫혀 있고 유계이다]]의 (3)), 공집합이 아니다. $w \in O$라 하자. $O$에는 평형점이 없으므로(궤도 (4)의 (ii)) 횡단 (2)의 (i)에 의해 중심이 $w$인 횡단 선분 $\Sigma$가 있다. 그 방향을 $\nu$, 반지름을 $r$이라 하고, 횡단 (3)을 $z_0 = w$, $\varepsilon = r$로 써서 $\delta$와 $\tau$를 얻는다. $v \in \omega$이고 $\lVert v - w \rVert < \delta$이면 횡단 (3)의 (iv)에 의해 $\varphi_v(\tau(v)) \in \Sigma$이고, 이 점은 $\omega$에도 든다. $w \in \omega \cap \Sigma$이고 차례 (3)에 의해 $\omega \cap \Sigma$의 점은 많아야 하나이므로 $\varphi_v(\tau(v)) = w$이다. 궤도 (1)의 (i)에 의해 $v$의 궤도는 $w$의 궤도 $O$와 같고 $v \in O$이다. 곧 $B(w, \delta) \cap \omega \subseteq O$이다.

$B(w, \delta) \cap \omega \subseteq O$인 열린 공 $B(w, \delta)$($w \in O$, $\delta > 0$) 전체의 합집합을 $G$라 하면 $G$는 열린집합이고 $G \cap \omega = O$이다. 따라서 $O$는 $\omega$에서 열린집합이면서 닫힌집합이고 공집합이 아니다. $\omega$는 연결이므로 [[connected-space|연결공간]]의 (1)에 의해 $O = \omega$이다.

**(3)** 첫 문장의 $I_y = \mathbb{R}$은 보였다. $y$의 해는 두 방향 모두 콤팩트 집합 $\omega$에 머물므로, 콤팩트 집합에 머무는 해의 ω-극한집합의 (2)를 $f$와 $-f$에 쓰면 $\omega_f(y)$와 $\omega_{-f}(y)$는 공집합이 아니고 $\omega$에 포함된다.

$z \in \omega_f(y)$가 평형점이 아니라 하자. $z$를 중심으로 하는 횡단 선분 $\Sigma$를 잡는다. 횡단 (5)를 $T = 0$에 쓰면 $0 < s$이고 $\varphi_y(s) \in \Sigma$인 $s$가 있고, $T = s$에 쓰면 $s < t$이고 $\varphi_y(t) \in \Sigma$인 $t$가 있다. $\varphi_y(s)$, $\varphi_y(t)$, $z$는 모두 $\omega \cap \Sigma$의 점이므로 차례 (3)에 의해 같은 점이다. 궤도 (2)의 (ii)에 의해 $\varphi_y$의 주기가 있다. $z$는 $y$의 궤도의 점이고 평형점이 아니므로 $y$도 평형점이 아니다(궤도 (4)의 (i)). 따라서 $\varphi_y$는 주기해이다. 그 궤도는 $\omega$에 포함되므로 (2)에 의해 $\omega$와 같다.

$z \in \omega_{-f}(y)$가 평형점이 아닐 때도 같다. $z$를 중심으로 하는 $x' = f(x)$의 횡단 선분 $\Sigma$는 횡단 (1)의 (ii)에 의해 $x' = -f(x)$의 횡단 선분이기도 하다. 횡단 (5)를 $-f$에 두 번 쓰면 $0 < s < t$이고 $\varphi_y(-s)$, $\varphi_y(-t) \in \Sigma$인 $s$, $t$가 있다. 두 점은 $\omega \cap \Sigma$의 점이므로 $z$와 같고, 나머지는 앞과 같다.

**(1)** $y \in \omega$라 하자. (3)에 의해 $\omega_f(y)$는 공집합이 아니고 $\omega$에 포함되므로 평형점이 아닌 점을 품는다. 다시 (3)에 의해 $\varphi_y$는 주기해이고 $\omega$는 $y$의 궤도이다. $\omega$는 공집합이 아니므로 그런 $y$가 있다.

**(4)** $s \in I_x$이고 $z = \varphi_x(s) \in \omega_f(x)$라 하자. $z$가 평형점이면 궤도 (4)의 (ii)에 의해 $x = z$이고 $x$는 평형점이다. $z$가 평형점이 아니라 하자. $z$를 중심으로 하는 횡단 선분 $\Sigma$를 잡고, 지나는 시각 $t$에서의 자리를 $b(t)$로 쓰자. $s$는 지나는 시각이고 $b(s) = 0$이다. $\varphi_x$가 단사라 하면 차례 (2)의 (i)에 의해 $b$는 순증가이거나 순감소이다. 횡단 (5)에 의해 $s < t$인 지나는 시각 $t$가 있고 $b(t) \ne 0$이다. 다시 횡단 (5)에 의해 $t < t'$이고 $\lVert \varphi_x(t') - z \rVert < |b(t)|$인 지나는 시각 $t'$이 있으며, [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해 $|b(t')| \le \lVert \varphi_x(t') - z \rVert < |b(t)|$이다. 그런데 $b$가 순증가이면 $0 < b(t) < b(t')$이고 순감소이면 $b(t') < b(t) < 0$이므로 모순이다. 따라서 $\varphi_x$는 단사가 아니고, 궤도 (3)에 의해 $x$는 평형점이거나 $\varphi_x$는 주기해이다.

**(5)** $x' = -f(x)$의 $x$에서 출발한 최대 해는 시각 $-t_1$부터 $K$에 머물고 $0 \le -t_1$이므로, 이 방정식에 (1)–(3)을 쓸 수 있다. $f$와 $-f$의 평형점은 같다. $I_y = \mathbb{R}$일 때 $\varphi_y(T) = y$인 것과 $\varphi_y(-T) = y$인 것은 궤도 (2)의 (i)에 의해 같은 말이고, 주기가 있으면 $I_y = \mathbb{R}$이므로, 두 방정식의 주기해는 같은 점에서 출발하고 그 궤도도 같은 집합이다. (3)의 $\omega_f(y)$와 $\omega_{-f}(y)$는 서로 자리만 바뀐다.

**(6)** (가)를 가정하고 $x \in M$이라 하자. $M$은 콤팩트 불변집합이므로 $I_x = \mathbb{R}$이고, $K = M$, $t_1 = 0$으로 두면 $\omega_f(x)$는 $M$에 포함되는 공집합이 아닌 콤팩트 집합이며 불변이다. (가)에 의해 $\omega_f(x) = M$이다. $M$에 평형점 $p$가 있으면 $\{p\}$는 닫힌집합이고 불변이므로 $M = \{p\}$이고, 없으면 (1)에 의해 $M$은 주기해의 궤도이다. 거꾸로 (나)를 가정하자. $M = \{p\}$이면 (가)는 분명하다. $M$이 주기해의 궤도이고 $N \subseteq M$이 공집합이 아니고 불변이면, $y \in N$의 궤도는 $N$에 포함되고 궤도 (1)의 (i)에 의해 $M$과 같으므로 $N = M$이다.

**(7)의 (i)** $\varphi_y$가 주기해이고 $O$가 $y$의 궤도라 하자. 궤도 (3)의 (ii)에 의해 $\varphi_y$는 단순 주기 곡선이고 연속이며 $O = \varphi_y(\mathbb{R})$이므로, 단순 닫힌 곡선의 (5)에 의해 $O$는 단순 닫힌 곡선이다. $v \in \operatorname{ins}(O) \cap U$라 하자. $v \notin O$이므로 궤도 (1)의 (ii)에 의해 $v$의 궤도는 $O$와 만나지 않는다. $v$의 궤도는 연결이므로(궤도 (5)의 (i)) 조르당 곡선 정리의 (4)에 의해 $\operatorname{ins}(O)$에 포함된다. 바깥쪽도 같다.

**(7)의 (ii)** 조르당 곡선 정리의 (3)에 의해 $\operatorname{ins}(O) \cup O$는 콤팩트이다. (i)에 의해 불변집합 $\operatorname{ins}(O)$와 $O$의 합집합이므로 불변이고, 콤팩트 불변집합의 점 $y$에서는 $I_y = \mathbb{R}$이다.
:::

## 예시와 반례

:::example[식을 쓰지 않고 찾는 주기해]
[[limit-cycle-example|단위원으로 다가가는 해]]의 방정식 $f(x) = (1 - \lVert x \rVert^2)x + Jx$에서는 해의 식을 구해 ω-극한집합이 단위원임을 보였습니다. 이 정리를 쓰면 주기해가 있다는 것은 식 없이 나옵니다. $x = \tfrac{1}{2}e_1$이라 하고 $u(t) = \lVert \varphi_x(t) \rVert^2$이라 합시다. $u' = 2\langle \varphi_x, f(\varphi_x) \rangle = 2u(1 - u)$이므로
$$
\bigl((1 - u)^2\bigr)' = -4u(1 - u)^2 \le 0
$$
입니다. $u(0) = \tfrac{1}{4}$이므로 $0 \le t$이면 $|1 - u(t)| \le \tfrac{3}{4}$이고 $\tfrac{1}{4} \le u(t) \le \tfrac{7}{4}$입니다. 따라서 $0$ 이상인 시각에 해는 콤팩트 집합 $\{z : \tfrac{1}{4} \le \lVert z \rVert^2 \le \tfrac{7}{4}\}$에 머물고, 평형점은 $0$뿐이므로 $\omega_f(x)$에는 평형점이 없습니다. (1)에 의해 $\omega_f(x)$는 주기해의 궤도입니다.
:::

:::counterexample[네 변수에서 되풀이하지 않는 해]
$\mathbb{R}^4$에서 $\alpha = \sqrt{2}$이고 $f(x) = (-x_2, x_1, -\alpha x_4, \alpha x_3)$이라 합시다. 대입해 보면, $x$에서 출발한 해는 앞의 두 좌표를 $t$만큼, 뒤의 두 좌표를 $\alpha t$만큼 [[flow-examples|흐름의 예]]의 (5)의 식으로 돌린 것입니다. 특히 $c = (1, 0, 1, 0)$에서 출발한 해는
$$
\begin{aligned}
\varphi_c(t) = (&\cos t, \sin t, \\
&\cos(\alpha t), \sin(\alpha t))
\end{aligned}
$$
입니다. 이 해는 콤팩트 집합 $N = \{x : x_1^2 + x_2^2 = 1,\ x_3^2 + x_4^2 = 1\}$에 머물므로 $\omega_f(c)$는 공집합이 아니고 $N$에 포함되며, $N$에는 평형점이 없습니다. 그런데 $N$의 어느 점에서 출발한 해도 주기해가 아닙니다. $T > 0$이 주기이면 앞의 두 좌표가 되돌아오므로 $T = 2\pi m$, 뒤의 두 좌표가 되돌아오므로 $\alpha T = 2\pi k$인 자연수 $m$, $k$가 있고(같은 항목의 (5)), $\alpha = k/m$이 되어 $\sqrt{2}$가 [[sqrt2-is-irrational|무리수]]라는 것과 어긋나기 때문입니다. 그래서 $\omega_f(c)$는 주기해의 궤도가 아닙니다. (1)의 결론은 평면을 떠나면 성립하지 않을 수 있습니다.
:::

:::counterexample[갇히지 않은 해]
$U = \mathbb{R}^2$이고 모든 $x$에서 $f(x) = e_1$이라 합시다. 평형점은 하나도 없지만 해 $\varphi_x(t) = x + te_1$은 콤팩트 집합에 머물지 않고 $\omega_f(x) = \emptyset$입니다. 주기해도 없습니다. 평형점이 없다는 것만으로 주기해가 나오지는 않습니다.
:::

## 확인 질문

:::check[서로 다른 두 주기해의 궤도를 함께 품는 $\omega_f(x)$가 있는가? 여기서 해는 콤팩트 집합에 머문다고 하자.]
없습니다. $O_1$과 $O_2$가 주기해의 궤도이고 $\omega_f(x)$에 포함되면 (2)에 의해 $\omega_f(x) = O_1$이고 $\omega_f(x) = O_2$이므로 $O_1 = O_2$입니다.
:::

:::check[$O$가 주기해의 궤도이고 $x \in \operatorname{ins}(O) \cap U$이다. $\operatorname{outs}(O)$의 점이 $\omega_f(x)$에 들 수 있는가?]
$\omega_f(x)$가 정의된다고 합시다. 들 수 없습니다. (7)의 (i)에 의해 $0 \le t$인 모든 $t$에서 $\varphi_x(t) \in \operatorname{ins}(O)$이므로 [[omega-limit-set|ω-극한집합]]의 (1)의 (ii)에 의해 $\omega_f(x)$는 $\operatorname{ins}(O)$의 폐포에 포함됩니다. 조르당 곡선 정리의 (3)에 의해 그 폐포는 $\operatorname{ins}(O) \cup O$입니다. $O$의 점은 $\omega_f(x)$에 들 수 있습니다. 위의 첫 예에서 단위원의 안쪽에서 출발한 해가 그렇습니다.
:::
