---
title: 해를 가두는 영역과 주기해
title_en: Trapping Regions and Periodic Solutions
aliases: [가둠 영역, 가두는 영역, 고리 모양의 앞쪽 불변집합, 주기해가 있는 고리, trapping region, annular trapping region, existence of a periodic orbit in an annulus]
kind: theorem
field: dynamical-systems
msc: ["34C25", "37E35", "34C05"]
level: undergrad
proof: full
summary: "평면의 콤팩트 집합이 앞쪽 불변이고 평형점을 품지 않으면 그 안에 주기해의 궤도가 있다. 함수의 두 준위 사이의 집합은 두 준위에서 해가 모두 안쪽으로 들어가면 앞쪽 불변이다. 특히 동심원 둘 사이의 고리에서 화살표가 안쪽 원에서는 바깥으로, 바깥 원에서는 안으로 향하고 평형점이 없으면, 고리 안에 다른 해가 다가가는 주기해의 궤도가 있다."
requires: [set, subset, set-operations, function, real-number-arithmetic, real-order-axioms, order-properties-of-reals, absolute-value, interval, upper-bound-and-supremum, infimum-exists, derivative, derivative-and-monotonicity, real-function-space, standard-inner-product, norm-in-inner-product-space, open-set-in-metric-space, compact-space, compact-metric-closed-and-bounded, heine-borel-in-rn, continuity-of-maps-into-rn, curves-and-mean-value-inequality, continuously-differentiable-map, continuously-differentiable-rules, continuously-differentiable-maps-are-locally-lipschitz, vector-fields-and-forms, plane-and-complex-plane, equilibrium-and-stability, derivative-along-solutions, flow-of-an-autonomous-system, flow-examples, orbit-of-an-autonomous-system, invariant-set-of-an-autonomous-system, omega-limit-set, limit-set-in-a-compact-set, limit-cycle-example, poincare-bendixson-theorem]
sources:
  - ref: afp-poincare-bendixson
    loc: "poincare_bendixson_applied, Poincare_Bendixson.thy:2757–2761; limit_cycle, Poincare_Bendixson.thy:2781–2784; poincare_bendixson_limit_cycle, Poincare_Bendixson.thy:2786–2791; cx, cy, trapC, Examples.thy:14–15, 52"
    checked: original
    note: "이 원본의 poincare_bendixson_applied 는 정의역에 포함되는 공집합이 아닌 콤팩트 집합 K 가 앞쪽 불변이고 평형점을 품지 않으면 K 에 포함되는 주기 궤도가 있다는 것이다((1)). limit_cycle 은 자기 위에 있지 않은 점의 ω-극한집합이나 α-극한집합이 되는 주기 궤도이고, poincare_bendixson_limit_cycle 은 K 의 점 가운데 시각을 거꾸로 돌리면 K 를 벗어나는 것이 있을 때 그런 궤도가 K 에 있다는 것이다. 이 항목은 두 준위의 점에서 출발한 해로 같은 결론을 얻는다((2)의 (ii)). 원본의 Examples.thy 는 첫 예로 x′ = −y + x(1 − x² − y²), y′ = x + y(1 − x² − y²) 와 반지름 1/2, 2 인 두 원 사이의 고리 trapC 를 쓴다. 고리로 주기해를 찾는 방법이 (3)과 같고, 이 항목의 예시는 다른 방정식이다."
  - ref: teschl-ode-dynamical-systems
    loc: "7.3절 The Poincaré–Bendixson theorem, Lemma 7.13 (p.222), limit cycle 의 설명과 ṙ = rf(r), θ̇ = 1 의 예 (p.226)"
    checked: original
    note: "(1)은 출처 Lemma 7.13 을 앞쪽 불변인 콤팩트 집합의 점에 쓴 것이다. 출처 p.226 은 다른 궤도를 끌어당기는 주기 궤도를 limit cycle 이라 부른다. 이 항목은 이름을 붙이지 않고 '다른 해의 ω-극한집합이 되는 주기해의 궤도'라고 말한다."
  - ref: lebl-diffyqs
    loc: "8.4절 Limit cycles, Theorem 8.4.1 뒤의 문단 (p.374), x′ = y + (x² + y² − 1)x, y′ = −x + (x² + y² − 1)y 의 예와 그 뒤 (p.375). 쪽수는 version 6.12 의 PDF"
    checked: original
    note: "출처는 푸앵카레–벤딕손 정리를 쓸 때 보통 영역에서 임계점마다 그 둘레의 작은 원판을 떼어 낸다고 적는다. (3)의 고리가 그렇게 얻은 영역이다. 첫째 확인 질문의 방정식은 출처 p.375 의 예에서 도는 방향을 바꾼 것이고, 출처는 단위원이 닫힌 궤도이며 다른 궤도가 모두 거기에서 멀어진다고 적는다. 둘째 확인 질문의 f(x) = Jx 도 도는 방향을 바꾸면 출처가 이어서 드는 선형계 x′ = y, y′ = −x 이고, 출처는 원이 모두 닫힌 궤도이지만 어느 것도 limit cycle 이 아니라고 적는다."
  - ref: planetmath-dynamical-systems
    loc: "limit cycle, 34A12-LimitCycle.tex:61–63"
    checked: original
    note: "출처는 주기해 Γ 가 Γ 위에 있지 않은 점에서 출발한 해의 α-극한집합이나 ω-극한집합이면 Γ 를 limit cycle 이라 한다. (2)의 (ii)의 마지막 문장이 말하는 궤도가 ω-극한집합 쪽의 뜻에서 이것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$U$는 $\mathbb{R}^2$의 열린집합이고 $f : U \to \mathbb{R}^2$는 [[equilibrium-and-stability|평형점과 점근 안정]]의 가정을 만족한다. 최대 해 $\varphi_x : I_x \to \mathbb{R}^2$와 평형점은 그 항목의 것이고, 앞쪽 불변은 [[invariant-set-of-an-autonomous-system|자율 연립 방정식의 불변집합]], $\omega_f(x)$는 [[omega-limit-set|ω-극한집합]], "주기해의 궤도"는 [[poincare-bendixson-theorem|푸앵카레–벤딕손 정리]]의 것이다. 연속미분가능한 $V$에 대하여 $V_f(x) = \langle \operatorname{grad} V(x), f(x) \rangle$는 [[derivative-along-solutions|해를 따른 도함수와 제일적분]]이다. 다음이 성립한다.

1. (앞쪽 불변인 콤팩트 집합) $K$가 $U$의 공집합이 아닌 콤팩트 부분집합이고 앞쪽 불변이며 평형점을 품지 않는다고 하자. 그러면 모든 $x \in K$에서 $\omega_f(x)$가 정의되고, $\omega_f(x)$는 $K$에 포함되는 주기해의 궤도이다. 특히 $K$에 포함되는 주기해의 궤도가 있다.
2. (두 준위 사이) $O$가 $\mathbb{R}^2$의 열린집합이고 $O \subseteq U$이며 $V : O \to \mathbb{R}$가 연속미분가능하고 $a < b$라 하자. $K = \{x \in O : a \le V(x) \le b\}$가 콤팩트이고, $V(x) = a$인 모든 $x \in O$에서 $0 < V_f(x)$이며 $V(x) = b$인 모든 $x \in O$에서 $V_f(x) < 0$이라 하자. $G = \{x \in O : a < V(x) < b\}$라 하자.
   - (i) $x \in K$이고 $0 < t \in I_x$이면 $\varphi_x(t) \in G$이다. 따라서 $K$는 앞쪽 불변이다. 이런 $K$를 해를 **가두는 영역**(trapping region)이라 부르기도 한다.
   - (ii) $K$가 평형점을 품지 않으면, 모든 $x \in K$에서 $\omega_f(x)$는 $G$에 포함되는 주기해의 궤도이다. $V(x)$가 $a$이거나 $b$이면 $x$는 그 궤도의 점이 아니다. 곧 그 궤도는 그 위에 있지 않은 점에서 출발한 해의 ω-극한집합이다.
3. (고리) $c \in \mathbb{R}^2$이고 $0 < r_1 < r_2$이며, 고리
   $$
   \begin{aligned}
   A = \{x \in \mathbb{R}^2 :\ &r_1 \le \lVert x - c \rVert, \\
   &\lVert x - c \rVert \le r_2\}
   \end{aligned}
   $$
   가 $U$에 포함되고 평형점을 품지 않는다고 하자. $\lVert x - c \rVert = r_1$인 모든 $x$에서 $0 < \langle f(x), x - c \rangle$이고 $\lVert x - c \rVert = r_2$인 모든 $x$에서 $\langle f(x), x - c \rangle < 0$이면, $A$는 앞쪽 불변이고, 모든 $x \in A$에서 $\omega_f(x)$는 $\{z : r_1 < \lVert z - c \rVert < r_2\}$에 포함되는 주기해의 궤도이다. $\lVert x - c \rVert$가 $r_1$이거나 $r_2$이면 $x$는 그 궤도의 점이 아니다.
4. (시각 뒤집기) (2)의 두 부등식의 방향을 모두 바꾸거나 (3)의 두 부등식의 방향을 모두 바꾸면, $x' = -f(x)$가 원래의 가정을 만족한다. 따라서 $K$나 $A$가 공집합이 아니고 평형점을 품지 않으면, 이때에도 그 안에 $x' = f(x)$의 주기해의 궤도가 있다.
:::

:::english
$U$ is an open subset of $\mathbb{R}^2$ and $f : U \to \mathbb{R}^2$ satisfies the assumption of the entry on equilibrium points and asymptotic stability. The maximal solution $\varphi_x : I_x \to \mathbb{R}^2$ and equilibrium points are those of that entry; forward invariance, $\omega_f(x)$ and "the orbit of a periodic solution" are those of the entries on invariant sets, on the ω-limit set and on the Poincaré–Bendixson theorem. For a continuously differentiable $V$, $V_f(x) = \langle \operatorname{grad} V(x), f(x) \rangle$ is the derivative along solutions. The following hold.

1. (A forward invariant compact set) Let $K$ be a nonempty compact subset of $U$ that is forward invariant and contains no equilibrium point. Then $\omega_f(x)$ is defined for every $x \in K$, and it is the orbit of a periodic solution contained in $K$. In particular there is an orbit of a periodic solution contained in $K$.
2. (Between two levels) Let $O$ be an open subset of $\mathbb{R}^2$ with $O \subseteq U$, let $V : O \to \mathbb{R}$ be continuously differentiable and let $a < b$. Suppose that $K = \{x \in O : a \le V(x) \le b\}$ is compact, that $0 < V_f(x)$ for all $x \in O$ with $V(x) = a$, and that $V_f(x) < 0$ for all $x \in O$ with $V(x) = b$. Let $G = \{x \in O : a < V(x) < b\}$.
   - (i) If $x \in K$ and $0 < t \in I_x$, then $\varphi_x(t) \in G$. Hence $K$ is forward invariant. Such a $K$ is also called a **trapping region**.
   - (ii) If $K$ contains no equilibrium point, then for every $x \in K$, $\omega_f(x)$ is the orbit of a periodic solution contained in $G$. If $V(x)$ is $a$ or $b$, then $x$ is not a point of that orbit. That is, the orbit is the ω-limit set of a solution starting at a point that is not on it.
3. (An annulus) Let $c \in \mathbb{R}^2$ and $0 < r_1 < r_2$, and suppose that the annulus
   $$
   \begin{aligned}
   A = \{x \in \mathbb{R}^2 :\ &r_1 \le \lVert x - c \rVert, \\
   &\lVert x - c \rVert \le r_2\}
   \end{aligned}
   $$
   is contained in $U$ and contains no equilibrium point. If $0 < \langle f(x), x - c \rangle$ for all $x$ with $\lVert x - c \rVert = r_1$ and $\langle f(x), x - c \rangle < 0$ for all $x$ with $\lVert x - c \rVert = r_2$, then $A$ is forward invariant, and for every $x \in A$, $\omega_f(x)$ is the orbit of a periodic solution contained in $\{z : r_1 < \lVert z - c \rVert < r_2\}$. If $\lVert x - c \rVert$ is $r_1$ or $r_2$, then $x$ is not a point of that orbit.
4. (Reversal of time) If both inequalities in (2) are reversed, or both inequalities in (3) are reversed, then $x' = -f(x)$ satisfies the original assumption. Hence, if $K$ or $A$ is nonempty and contains no equilibrium point, then in this case too it contains an orbit of a periodic solution of $x' = f(x)$.
:::

## 직관

푸앵카레–벤딕손 정리를 쓰려면 해를 콤팩트 집합에 가두어야 합니다. 해의 식을 모르는데 어떻게 가둘까요? 집합의 테두리에서 화살표가 모두 안쪽을 향하는지만 보면 됩니다. 테두리에 닿은 해는 곧바로 안으로 밀려 들어가므로 밖으로 나갈 틈이 없습니다. 이런 집합을 해를 가두는 영역이라고 부릅니다.

안쪽을 향한다는 말을 식으로 하는 방법이 (2)입니다. 테두리를 함수 $V$의 값이 $a$인 곳과 $b$인 곳으로 적으면, 값이 $b$인 곳에서는 $V$가 줄어들고 값이 $a$인 곳에서는 늘어난다는 것이 "안으로 향한다"는 뜻입니다. (3)은 $V$를 중심에서의 거리의 제곱으로 둔 경우입니다. 이때 테두리는 두 원입니다.

테두리를 두 개로 하는 까닭이 있습니다. 바깥 원만으로 해를 가둘 수 있는 방정식이라도 안쪽에 평형점이 있으면 해가 그리로 수렴할 수 있습니다. 평형점 둘레의 작은 원에서 화살표가 바깥을 향하면, 그 원 안쪽을 떼어 내어 평형점이 없는 고리를 얻습니다.

(2)의 (ii)에서 두 준위의 부등식이 순부등식이라는 것이 한 가지를 더 말해 줍니다. 테두리에서 출발한 해는 다시 테두리로 돌아오지 못하므로 주기해가 아닙니다. 그래서 고리 안의 주기해의 궤도에는 거기로 다가가는 다른 해가 있습니다.

## 증명

:::idea
(1)은 푸앵카레–벤딕손 정리를 그대로 쓴 것이다. (2)는 해가 $G$를 처음 떠나는 시각을 본다. 그 시각에 $V$의 값은 $a$이거나 $b$인데, 값이 $b$이면 그 바로 앞에서 $V$의 값이 $b$보다 컸어야 하고, 값이 $a$이면 $a$보다 작았어야 한다.
:::

:::hint
$V(\varphi_x(t))$를 $t$의 함수로 보고, 값이 $b$인 시각에서 도함수의 부호를 본다.
:::

:::hint
(2)의 (ii)에서 $y$가 $K$ 안의 주기해의 궤도의 점이고 $T$가 주기이면 $y = \varphi_y(T)$이다. (i)은 이 점에 대하여 무엇을 말하는가?
:::

:::proof
**(1)** $x \in K$라 하자. $K$가 앞쪽 불변이므로 $0 \le t$인 모든 $t \in I_x$에서 $\varphi_x(t) \in K$이다. [[limit-set-in-a-compact-set|콤팩트 집합에 머무는 해의 ω-극한집합]]의 (1)과 (2)를 $t_1 = 0$에 쓰면 $\omega_f(x)$가 정의되고 $K$에 포함된다. $K$에 평형점이 없으므로 푸앵카레–벤딕손 정리의 (1)에 의해 $\omega_f(x)$는 주기해의 궤도이다. $K$는 공집합이 아니다.

**(2)의 (i)** $s \in I_x$이고 $\varphi_x(s) \in O$이면, $O$가 열린집합이고 $\varphi_x$가 연속이므로 $s$ 가까이의 $t$에서 $\varphi_x(t) \in O$이고, 해를 따른 도함수의 (1)에 의해 $V(\varphi_x(t))$는 거기에서 연속미분가능하며 $s$에서의 도함수는 $V_f(\varphi_x(s))$이다. 도함수가 연속이므로 다음이 성립한다.

- (가) $V(\varphi_x(s)) = b$이면 이 도함수는 $s$ 가까이에서 음수이고 $V(\varphi_x(t))$는 거기에서 순감소이다. 곧 $s$보다 조금 작은 $t$에서는 $b < V(\varphi_x(t))$이고 $s$보다 조금 큰 $t$에서는 $V(\varphi_x(t)) < b$이다.
- (나) $V(\varphi_x(s)) = a$이면 같은 까닭으로 $s$보다 조금 작은 $t$에서는 $V(\varphi_x(t)) < a$이고 $s$보다 조금 큰 $t$에서는 $a < V(\varphi_x(t))$이다.

$x \in K$라 하자. $V(x)$가 $a$, $b$이거나 그 사이의 수이거나, (가), (나)와 $V(\varphi_x(t))$의 연속에 의해 충분히 작은 양수 $t$에서 $\varphi_x(t) \in G$이다. $\{t \in I_x : 0 < t,\ \varphi_x(t) \notin G\}$가 공집합이 아니라 하고 그 하한을 $t^*$라 하자. 방금 본 것에 의해 $0 < t^*$이고 $t^* \in I_x$이며, $0 < t < t^*$이면 $\varphi_x(t) \in G$이다. $G$는 $O$ 위의 연속함수 $V$로 정한 열린집합이므로, $\varphi_x(t^*) \in G$이면 $t^*$ 가까이의 모든 $t$에서 $\varphi_x(t) \in G$가 되어 $t^*$가 하한이라는 것과 어긋난다. 따라서 $\varphi_x(t^*) \notin G$이다. $K$는 콤팩트이므로 닫힌집합이고 $t^*$보다 작은 양수 $t$에서 $\varphi_x(t) \in G \subseteq K$이므로 $\varphi_x(t^*) \in K$이다. 그러므로 $V(\varphi_x(t^*))$는 $a$이거나 $b$이다. $b$이면 (가)에 의해 $t^*$보다 조금 작은 $t$에서 $b < V(\varphi_x(t))$이고, $a$이면 (나)에 의해 $V(\varphi_x(t)) < a$이다. 둘 다 $\varphi_x(t) \in G$와 어긋난다. 따라서 $0 < t \in I_x$이면 $\varphi_x(t) \in G$이다. $\varphi_x(0) = x \in K$이고 $G \subseteq K$이므로 $K$는 앞쪽 불변이다.

**(2)의 (ii)** $x \in K$이면 $K$는 공집합이 아니고, (i)과 (1)에 의해 $\omega_f(x)$는 $K$에 포함되는 주기해의 궤도이다. $y$가 그 궤도의 점이면 [[orbit-of-an-autonomous-system|해의 궤도와 주기해]]의 (2)의 (iii)에 의해 $\varphi_y$의 주기 $T$가 있고, (i)에 의해 $y = \varphi_y(T) \in G$이다. $V(x)$가 $a$이거나 $b$이면 $x \notin G$이므로 $x$는 이 궤도의 점이 아니다.

**(3)** $x \in U$에서의 값이 $V(x) = \lVert x - c \rVert^2 = (x_1 - c_1)^2 + (x_2 - c_2)^2$인 함수는 [[continuously-differentiable-rules|연속미분가능한 사상의 규칙]]의 (1), (3), (4)에 의해 연속미분가능하고 $\operatorname{grad} V(x) = 2(x - c)$이므로 $V_f(x) = 2\langle f(x), x - c \rangle$이다. $O = U$, $a = r_1^2$, $b = r_2^2$으로 두면 $K = A$이다. $A$는 닫혀 있고 유계이므로 [[heine-borel-in-rn|ℝⁿ 의 하이네–보렐 정리]]의 (3)에 의해 콤팩트이고, (2)의 가정이 모두 성립한다. $G = \{z : r_1 < \lVert z - c \rVert < r_2\}$이다.

**(4)** $V_{-f} = -V_f$이고 $\langle -f(x), x - c \rangle = -\langle f(x), x - c \rangle$이므로 첫 문장이 성립한다. $f$와 $-f$의 평형점은 같고, 주기해의 궤도도 같은 집합이다(푸앵카레–벤딕손 정리의 (5)). $x' = -f(x)$에 (2)의 (ii)와 (3)을 쓴다.
:::

## 예시와 반례

:::example[해의 식을 모르는 방정식의 주기해]
$\mathbb{R}^2$에서
$$
\begin{aligned}
f(x)_1 &= x_1 - x_2 - x_1^3, \\
f(x)_2 &= x_1 + x_2 - x_2^3
\end{aligned}
$$
이라 합시다. 두 성분이 다항식이므로 $f$는 연속미분가능하고 가정을 만족합니다([[continuously-differentiable-maps-are-locally-lipschitz|연속미분가능한 사상은 상태 변수에 대하여 국소 립시츠]]의 (4)). $\rho = \lVert x \rVert$로 두면
$$
\langle f(x), x \rangle = \rho^2 - (x_1^4 + x_2^4)
$$
이고, $\rho^4 = x_1^4 + x_2^4 + 2x_1^2x_2^2$에서 $\tfrac{1}{2}\rho^4 \le x_1^4 + x_2^4 \le \rho^4$입니다. $\rho = \tfrac{1}{2}$이면 $\langle f(x), x \rangle \ge \tfrac{1}{4} - \tfrac{1}{16} > 0$이고, $\rho = \tfrac{3}{2}$이면 $\langle f(x), x \rangle \le \tfrac{9}{4} - \tfrac{81}{32} = -\tfrac{9}{32} < 0$입니다.

고리 $\tfrac{1}{2} \le \lVert x \rVert \le \tfrac{3}{2}$에 평형점이 없다는 것은 다음 식으로 확인합니다.
$$
\begin{aligned}
&x_1f(x)_2 - x_2f(x)_1 \\
&\quad = \rho^2 + x_1x_2(x_1^2 - x_2^2)
\end{aligned}
$$
$(2x_1x_2)^2 + (x_1^2 - x_2^2)^2 = \rho^4$이므로 $|x_1x_2(x_1^2 - x_2^2)| \le \tfrac{1}{4}\rho^4$이고, $0 < \rho < 2$이면 위의 값은 $\rho^2(1 - \tfrac{1}{4}\rho^2)$ 이상이므로 양수입니다. 따라서 $f(x) \ne 0$입니다. (3)에 의해 이 고리 안에 주기해의 궤도가 있고, 두 원 위의 점에서 출발한 해의 ω-극한집합은 모두 고리 안의 주기해의 궤도입니다. 이 논법은 주기해의 궤도가 하나뿐인지는 말해 주지 않습니다.
:::

:::counterexample[평형점이 있는 원판]
$f(x) = -x$이고 $K = \{x : \lVert x \rVert \le 1\}$이라 합시다. 테두리에서 $\langle f(x), x \rangle = -1 < 0$이고 해 $\exp(-t)x$는 $K$를 떠나지 않으므로 $K$는 콤팩트하고 앞쪽 불변입니다. 그러나 모든 해가 $0$으로 수렴하고 주기해는 없습니다. (1)에서 평형점이 없다는 가정을 뺄 수 없습니다.
:::

:::counterexample[화살표가 한쪽으로만 흐르는 고리]
모든 $x$에서 $f(x) = e_1$이라 하고 고리 $1 \le \lVert x \rVert \le 2$를 봅시다. 평형점은 없습니다. 그러나 바깥 원에서 $\langle f(x), x \rangle = x_1$은 $x = 2e_1$에서 양수이므로 (3)의 가정이 깨집니다. 해 $x + te_1$은 고리를 벗어나고 주기해는 하나도 없습니다.
:::

## 확인 질문

:::check[$f(x) = (\lVert x \rVert^2 - 1)x + Jx$일 때 고리 $\tfrac{1}{2} \le \lVert x \rVert \le 2$에서 이 정리는 무엇을 말하는가? $J$는 [[plane-and-complex-plane|직각 회전]]이다.]
$\langle f(x), x \rangle = \lVert x \rVert^2(\lVert x \rVert^2 - 1)$은 안쪽 원에서 음수이고 바깥 원에서 양수입니다. (3)의 두 부등식이 모두 반대 방향이므로 (4)를 씁니다. $\langle f(x), Jx \rangle = \lVert x \rVert^2 > 0$이므로 고리에는 평형점이 없습니다. 따라서 고리 안에 주기해의 궤도가 있습니다. 실제로 단위원이 그 궤도입니다. $x_2$의 부호를 바꾸는 좌표로 옮기면 $x' = -f(x)$는 [[limit-cycle-example|단위원으로 다가가는 해]]의 방정식이 됩니다. 그래서 고리의 해는 시각을 거꾸로 돌릴 때 단위원으로 다가갑니다.
:::

:::check[$f(x) = Jx$이면 고리 $1 \le \lVert x \rVert \le 2$는 (1)의 가정을 만족하는가? (3)의 가정은 어떤가?]
[[flow-examples|흐름의 예]]의 (5)에 의해 해는 원점이 중심인 원 위를 돌므로 고리는 앞쪽 불변이고, 콤팩트하며 평형점을 품지 않습니다. 따라서 (1)의 가정을 만족하고, 실제로 고리는 주기해의 궤도로 가득 차 있습니다. 두 원에서 $\langle f(x), x \rangle = 0$이므로 (3)의 가정은 만족하지 않습니다. (3)의 결론 가운데 테두리의 점이 ω-극한집합에 들지 않는다는 부분도 성립하지 않습니다. $\lVert x \rVert = 1$이면 $\omega_f(x)$는 $x$를 품는 단위원 자신입니다.
:::
