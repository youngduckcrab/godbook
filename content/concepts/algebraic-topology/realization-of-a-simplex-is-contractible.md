---
title: 볼록집합과 단체의 실현은 축약가능하다
title_en: Convex Sets and Realizations of Simplices Are Contractible
aliases: [볼록집합은 축약가능하다, 단체의 실현은 축약가능하다, 뿔의 실현은 축약가능하다, 한 점으로 모이는 선분, convex sets are contractible, a simplex is contractible, the realization of a cone is contractible]
kind: theorem
proof: full
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: ℝⁿ 의 부분집합 S 의 점 p 가 있어 S 의 모든 점에서 p 로 가는 선분이 S 에 들면, (x, t) 를 (1 − t)x + tp 로 보내는 함수가 항등함수에서 p 의 상수함수로의 호모토피이므로 S 는 축약가능하다. 따라서 공집합이 아닌 볼록집합, 단체 하나의 기하적 단체, 한 꼭짓점에서 뿔 조건을 만족하는 단체 복합체(꽉 찬 단체와 뿔)의 실현은 축약가능하다.
requires: [set, subset, set-operations, function, real-number-arithmetic, interval, vector-space, real-function-space, euclidean-metric-on-rn, metric-space-examples, topology-examples, standard-topology-on-reals, metric-subspace-topology, subspace-topology, product-topology, max-metric-and-product-topology, maps-into-a-product, continuous-map, composition-of-continuous-maps, subspace-and-continuity, continuity-of-maps-into-rn, open-ball, convex-set, path-connected-space, homotopy-of-maps, contractible-space, abstract-simplicial-complex, simplicial-complex-examples, cone-is-acyclic, geometric-simplex, geometric-realization, path-components-of-a-realization]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.1 소절, Definition 4.1.3 뒤 문단, p.53; 4.1.6 Topological Invariance 소절, Definition 4.1.29, Example 4.1.7, Theorem 4.1.26, p.66; 8.5 절, Example 8.5.4, p.181"
    checked: original
    note: "출처 Definition 4.1.29 는 축약가능을 '한 점의 호모토피 형을 갖는다'로 정의하고, Example 4.1.7 은 단위 공 Bⁿ 에서 F(x, t) = (1 − t)x 로 두어 F(x, 0) = x, F(x, 1) = 0 을 적는 것으로 단위 공이 축약가능하다고 한다. 출처는 F 의 연속을 보이지 않는다. 이 항목의 (1)은 같은 식을 0 대신 아무 점 p 로 모으는 꼴이고 연속을 곱위상과 최대 거리로 증명한다. 이 사이트의 축약가능은 contractible-space 의 정의(공집합이 아니고 항등함수가 영호모토픽)이며 그 항목의 (3)이 출처의 정의와 같음을 진술한다. 이 자리의 출처는 단체의 실현이나 뿔의 실현을 다루지 않는다. 출처 8.5절 Example 8.5.4(p.181)는 표준 단체의 곱 ∆p × ∆q 가 축약가능하다고 증명 없이 쓴다. 이 항목은 곱을 다루지 않는다. 출처 Theorem 4.1.26 은 |K| 가 축약가능하면 K 가 비순환이라고 하지만, 이 강의는 호모토피 불변성을 다루지 않으므로 (4)에서 비순환을 이끌어 내지 않는다. Definition 4.1.3 뒤 문단(p.53)은 n-단체가 Bⁿ 과 위상동형이라고 적는다. 이것과 Example 4.1.7 을 합하면 단체가 축약가능하다는 것이 나오고, (4)의 (i)은 이것을 볼록성으로 직접 보인다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.2 Homology Groups 소절, Definition 4.1.15 뒤 문단, p.58; 4.2.2 Mayer-Vietoris Sequences 소절, Definition 4.2.2 앞 문단, p.72"
    checked: original
    note: "p.58 의 문단은 공간의 뿔을 '바깥의 한 점을 잡고 X 의 모든 점을 그 점에 직선으로 잇는다'고 설명하고 단체 복합체의 뿔 w ∗ K 를 만든다. p.72 의 문단은 뿔이 구멍을 막고 'contractible which means they are also acyclic' 이라고 적는다. 이 항목의 (4)의 (iii)이 뿔의 실현의 축약가능성이고 증명은 출처의 '직선으로 잇는다'를 운반 단체 안의 선분으로 쓴다. 출처의 기호 w ∗ K 대신 이 강의는 Cone_w(K) 를 쓴다."
  - ref: robins-algebraic-topology
    loc: "Homotopy of spaces 소절, arxiv_version.tex:212–213; Homological algebra 소절, arxiv_version.tex:505–506"
    checked: original
    note: "출처는 한 점의 호모토피 형을 갖는 공간을 contractible 이라 하고, 그런 공간의 기본군은 자명하며 이것이 단일연결보다 훨씬 강하다고 적는다(S² 는 단일연결이지만 축약가능하지 않다는 예). Homological algebra 소절은 축약가능한 공간의 단체 사슬 복합체에서는 k ≥ 1 에서 im d_{k+1} = ker d_k 여서 호몰로지군이 자명하다고 적는다(505–506). 이 강의는 이 사실을 쓰지 않는다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:56"
    checked: original
    note: "출처는 'Contractible complexes are R-acyclic for arbitrary R' 라고 적는다. 이 강의는 호모토피 불변성을 다루지 않으므로 이 사실을 쓰지 않는다. 뿔의 비순환성은 cone-is-acyclic 이 사슬 수준에서 따로 증명한다."
  - ref: lebl-basic-analysis-2
    loc: "8.1.4 Convexity, 정의와 그 뒤 문단, Proposition 8.1.20, p.16; 9.3.1 Path independent integrals, Definition 9.3.5 와 그 뒤 문단, p.86–87; 9.3.3 Exercises, Exercise 9.3.4, p.89"
    checked: original
    note: "p.16 의 정의는 볼록집합을 두 점을 잇는 선분 (1 − t)x + ty 를 품는 집합으로 정하고, 뒤 문단은 ℝ² − {0} 을 볼록이 아닌 연결집합의 예로 든다. 반례 '원점을 뺀 평면에는 선분이 모이는 점이 없다'가 같은 집합이다. Definition 9.3.5 는 ℝⁿ 의 열린집합 U 가 p 에 대해 star-shaped 인 것을 모든 x ∈ U 에서 (1 − t)p + tx ∈ U 로 정하고, 뒤 문단은 볼록이면 star-shaped 이지만 거꾸로는 아니라고 적는다. 이 항목의 (1)의 조건은 열린집합이라는 가정이 없는 같은 꼴(t 와 1 − t 를 바꾼 것)이고, 예시 '볼록이 아닌 L 자'가 볼록이 아닌 예이다. Proposition 8.1.20 은 ℝⁿ 의 열린 공 B(x, r) 가 볼록이라고 증명하고, (2)의 B(p, r) 가 같은 공이다. Exercise 9.3.4 는 별 모양 영역이 경로연결임을 보이게 하는데, (4)의 (iv)는 (1)의 조건을 만족하는 실현이 경로연결이라는 같은 꼴의 사실이다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 직선 호모토피의 연속 증명을 통독하고 출처 Example 4.1.7 이 연속을 보이지 않는다는 것을 확인"
updated: 2026-12-17
---

:::statement
$n$은 자연수이고 $\mathbb{R}^n$은 [[real-function-space|실숫값 함수의 공간과 ℝⁿ]]의 벡터공간이며, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 준다. $\mathbb{R}$에는 보통 위상([[standard-topology-on-reals]]의 (5))을 주고, $\mathbb{R}^n$과 $\mathbb{R}$의 부분집합, 특히 닫힌구간 $[0, 1]$([[interval]])에는 부분공간 위상([[subspace-topology]])을, 두 위상공간의 곱집합에는 곱위상([[product-topology|두 공간의 곱위상]])을 준다. 볼록과 볼록집합은 [[convex-set]]의 것이고, 열린 공 $B(p, r)$과 닫힌 공 $C(p, r)$은 [[open-ball]]의 것이다. 호모토피는 [[homotopy-of-maps|연속사상의 호모토피]]의 것이고, 축약가능과 항등함수 $i_S$, 상수함수 $c_p$는 [[contractible-space|축약가능한 공간]]의 것이며, 경로연결 공간은 [[path-connected-space|경로연결 공간]]의 것이다. 단체 복합체와 $V(K)$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 꽉 찬 단체와 뿔 $\operatorname{Cone}_w(K)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이며, 뿔 조건은 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 것이다. $n_K$, $e_{K,v}$, $\operatorname{conv}_K \sigma$, 실현 $X_K$, 운반 집합 $\operatorname{car}_K$는 [[geometric-realization|기하적 실현]]의 것이고, 실현에는 그 항목의 위상을 준다.

1. (한 점으로 모이는 선분) $S \subseteq \mathbb{R}^n$이고 $p \in S$이며, 모든 $x \in S$와 모든 $t \in [0, 1]$에서
   $$
   (1 - t)x + tp \in S
   $$
   라 하자. 그러면 $(x, t) \in S \times [0, 1]$에서의 값이 $(1 - t)x + tp$인 함수 $F : S \times [0, 1] \to S$가 있고, 다음이 성립한다.
   - (i) $F$는 $i_S$에서 $c_p$로의 호모토피이다. 곧 $F$는 연속이고, 모든 $x \in S$에서 $F(x, 0) = x$이며 $F(x, 1) = p$이다.
   - (ii) 모든 $t \in [0, 1]$에서 $F(p, t) = p$이다.
   - (iii) $S$는 축약가능하다.
2. (볼록집합) $S$가 $\mathbb{R}^n$의 공집합이 아닌 볼록집합이면 $S$의 모든 점 $p$가 (1)의 조건을 만족하고, 따라서 $S$는 축약가능하다. 특히 $\mathbb{R}^n$과, 모든 $p \in \mathbb{R}^n$과 $r > 0$에 대한 $B(p, r)$, $C(p, r)$은 축약가능하다.
3. (공집합) $\emptyset$은 $\mathbb{R}^n$의 볼록집합이지만 축약가능하지 않다.
4. (단체의 실현) $K$가 단체 복합체라 하자.
   - (i) $\sigma \in K$이면 $\operatorname{conv}_K \sigma$는 $\mathbb{R}^{n_K}$의 공집합이 아닌 볼록집합이고 축약가능하다. $\operatorname{conv}_K \sigma$에 $\mathbb{R}^{n_K}$에서 받은 부분공간 위상은 $X_K$에서 받은 부분공간 위상과 같다.
   - (ii) $K$가 꼭짓점 $w$에서 뿔 조건을 만족하면, 모든 $x \in X_K$와 모든 $t \in [0, 1]$에서
     $$
     (1 - t)x + t\,e_{K,w} \in X_K
     $$
     이다. 따라서 $X_K$는 $p = e_{K,w}$로 (1)의 조건을 만족하고 축약가능하다.
   - (iii) $V$가 $\mathbb{Z}$의 공집합이 아닌 유한 부분집합이면 $V$ 위의 꽉 찬 단체의 실현은 축약가능하다. $K$가 단체 복합체이고 $w \in \mathbb{Z} - V(K)$이면 $\operatorname{Cone}_w(K)$의 실현은 축약가능하다. $K$가 빈 복합체이어도 그렇다.
   - (iv) (ii)나 (iii)의 실현은 경로연결 공간이다.
:::

:::english
Let $n$ be a natural number, give $\mathbb{R}^n$ the Euclidean metric topology, subsets (in particular $[0, 1]$) the subspace topology, and products the product topology.

1. Let $S \subseteq \mathbb{R}^n$ and $p \in S$ with $(1 - t)x + tp \in S$ for all $x \in S$ and $t \in [0, 1]$. Then $F(x, t) = (1 - t)x + tp$ defines a map $F : S \times [0, 1] \to S$ and
   - (i) $F$ is a homotopy from $i_S$ to the constant map $c_p$;
   - (ii) $F(p, t) = p$ for all $t$;
   - (iii) $S$ is contractible.
2. A nonempty convex subset of $\mathbb{R}^n$ satisfies the hypothesis of (1) at each of its points, hence is contractible. In particular $\mathbb{R}^n$ and the balls $B(p, r)$, $C(p, r)$ are contractible.
3. $\emptyset$ is convex but not contractible.
4. Let $K$ be a simplicial complex.
   - (i) For $\sigma \in K$, $\operatorname{conv}_K \sigma$ is a nonempty convex subset of $\mathbb{R}^{n_K}$, hence contractible; its subspace topologies from $\mathbb{R}^{n_K}$ and from $X_K$ agree.
   - (ii) If $K$ satisfies the cone condition at a vertex $w$, then $(1 - t)x + t\,e_{K,w} \in X_K$ for all $x \in X_K$ and $t \in [0, 1]$, so $X_K$ is contractible.
   - (iii) The realization of the full simplex on a nonempty finite $V \subseteq \mathbb{Z}$ is contractible, and so is the realization of $\operatorname{Cone}_w(K)$ for $w \in \mathbb{Z} - V(K)$, even when $K$ is empty.
   - (iv) The realizations in (ii) and (iii) are path-connected.
:::

## 직관

집합의 모든 점에서 한 점 $p$로 곧게 선을 긋고, 시각 $t$에 모든 점을 그 선을 따라 $t$만큼 $p$ 쪽으로 옮기면, $t = 0$에서는 아무것도 움직이지 않고 $t = 1$에서는 모든 점이 $p$에 모입니다. 옮기는 동안 점들이 집합을 벗어나지 않으려면 그 선분들이 집합 안에 있어야 하고, (1)의 조건이 바로 그것입니다. 두 점을 잇는 선분이 모두 들어 있는 볼록집합은 어느 점을 $p$로 잡아도 되지만, 조건은 $p$ 하나로 가는 선분만 요구하므로 볼록이 아닌 집합에도 쓸 수 있습니다(예시 "볼록이 아닌 L 자").

단체 복합체의 실현은 대개 볼록이 아닙니다. 그래도 한 꼭짓점 $w$를 품도록 모든 단체를 넓힐 수 있으면(뿔 조건), 점 $x$에서 $e_{K,w}$로 가는 선분은 $x$의 운반 단체에 $w$를 더한 단체의 기하적 단체 안에 있습니다. 그 기하적 단체 하나는 볼록이므로 선분이 실현을 벗어나지 않습니다. 원뿔 모양의 실현을 꼭짓점으로 쥐어짜는 모습입니다.

3단원의 [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]은 같은 뿔의 호몰로지가 사라진다는 것을 사슬의 계산으로 보였습니다. 이 항목은 실현이라는 공간이 한 점으로 줄어든다는 것입니다. 두 사실은 같은 그림에서 나오지만, 축약가능한 실현의 복합체가 비순환이라는 일반 정리는 호모토피 불변성으로 증명되고 이 강의는 그것을 다루지 않으므로, 여기서는 한쪽에서 다른 쪽을 이끌어 내지 않습니다.

## 증명

:::idea
$F$의 연속만 확인하면 됩니다. $S$와 $[0, 1]$의 위상은 모두 거리위상이므로 곱위상은 최대 거리의 위상이고, 그러면 $F$는 거리공간에서 $\mathbb{R}^n$으로 가는 함수입니다. $(x, t)$를 $x$로 보내는 함수와 $t$로 보내는 함수가 연속이므로 실수배와 합으로 만든 $F$도 연속입니다. 실현의 경우는 운반 단체에 $w$를 더한 기하적 단체가 볼록이라는 것으로 (1)의 조건을 얻습니다.
:::

:::hint
(4)의 (ii)에서 $x$와 $e_{K,w}$가 함께 드는 기하적 단체를 찾아보세요. $\operatorname{car}_K(x) \cup \{w\}$가 그 단체입니다.
:::

:::proof
**(1)의 증명.** 가정에 의해 모든 $(x, t) \in S \times [0, 1]$에서 $(1 - t)x + tp \in S$이므로 $F : S \times [0, 1] \to S$는 함수이다. 연속을 보이자. [[metric-space-examples]]의 (3)의 부분공간 거리를 $S$에는 $\mathbb{R}^n$의 유클리드 거리에서, $[0, 1]$에는 $\mathbb{R}$의 보통 거리에서 주면, [[metric-subspace-topology|거리공간의 부분공간 위상]]의 (1)에 의해 그 거리위상은 각각 $S$와 $[0, 1]$에 준 부분공간 위상과 같다. 따라서 [[max-metric-and-product-topology|최대 거리와 곱위상]]의 (1)에 의해 $S \times [0, 1]$의 곱위상은 두 부분공간 거리로 만든 최대 거리 $d_{\max}$의 거리위상이고, $S \times [0, 1]$을 거리공간 $(S \times [0, 1], d_{\max})$로 보아 [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]을 쓸 수 있다.

$\pi_1 : S \times [0, 1] \to S$와 $\pi_2 : S \times [0, 1] \to [0, 1]$을 사영이라 하면 [[maps-into-a-product|곱으로 가는 함수]]의 (1)의 (i)에 의해 둘 다 연속이다. [[subspace-and-continuity|부분공간과 연속]]의 (1)의 (i)에 의해 포함함수 $S \to \mathbb{R}^n$과 $[0, 1] \to \mathbb{R}$는 연속이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $(x, t)$에서의 값이 $x$인 함수 $a : S \times [0, 1] \to \mathbb{R}^n$과 $(x, t)$에서의 값이 $t$인 함수 $b : S \times [0, 1] \to \mathbb{R}$는 연속이다. [[continuity-of-maps-into-rn|ℝⁿ 으로 가는 함수의 연속]]의 (2)에 의해 값이 $1$인 상수함수와 값이 $-1$인 상수함수는 연속이고 곱과 합도 연속이므로, $(x, t)$에서의 값이 $1 + (-1)t = 1 - t$인 함수 $u$는 연속이다. 같은 항목의 (3)에 의해 값이 $p$인 상수함수 $S \times [0, 1] \to \mathbb{R}^n$은 연속이고, 실숫값 연속함수와 $\mathbb{R}^n$ 값 연속함수의 곱과 두 $\mathbb{R}^n$ 값 연속함수의 합은 연속이다. 따라서 $(x, t)$에서의 값이 $u(x, t)a(x, t) + b(x, t)p = (1 - t)x + tp$인 함수 $S \times [0, 1] \to \mathbb{R}^n$은 연속이다. 이 함수의 값은 모두 $S$에 드므로 [[subspace-and-continuity|부분공간과 연속]]의 (3)의 (i)에 의해 같은 집합을 $S$로의 함수로 본 $F$도 연속이다.

(i) $x \in S$이면 [[vector-space|벡터공간]]의 공리에 의해 $F(x, 0) = 1x + 0p = x$이고 $F(x, 1) = 0x + 1p = p$이다. $i_S$와 $c_p$는 [[continuous-map|위상공간 사이의 연속함수]]의 (1), (2)에 의해 연속이므로, [[homotopy-of-maps|연속사상의 호모토피]]의 정의에 의해 $F$는 $i_S$에서 $c_p$로의 호모토피이다.

(ii) $F(p, t) = (1 - t)p + tp = \bigl((1 - t) + t\bigr)p = 1p = p$이다.

(iii) $p \in S$이므로 $S \ne \emptyset$이고, (i)에 의해 $i_S$는 $S$의 점 $p$의 상수함수 $c_p$와 호모토픽이다. 따라서 [[contractible-space|축약가능한 공간]]의 정의의 (i), (ii)가 성립하므로 $S$는 축약가능하다.

**(2)의 증명.** $p \in S$이고 $x \in S$, $t \in [0, 1]$이면 [[convex-set]]의 볼록의 정의에 의해 $(1 - t)x + tp \in S$이다. 따라서 $p$는 (1)의 조건을 만족하고, $S \ne \emptyset$이므로 그런 $p$가 있어 (1)의 (iii)에 의해 $S$는 축약가능하다. $\mathbb{R}^n$은 [[convex-set]]의 (2)의 (i)에 의해 볼록이고 영벡터를 원소로 가진다. $B(p, r)$과 $C(p, r)$은 같은 항목의 (3)에 의해 볼록이고, [[open-ball]]의 정의에 의해 $p$와 $p$의 거리 $0$이 $r$보다 작으므로 $p$를 원소로 가진다.

**(3)의 증명.** [[convex-set]]의 (2)의 (i)에 의해 $\emptyset$은 볼록이고, [[contractible-space|축약가능한 공간]]의 정의의 (i)에 의해 축약가능한 공간은 공집합이 아니다.

**(4)의 증명.** (i) $\sigma \in K$이면 $\sigma \ne \emptyset$이므로 [[geometric-realization|기하적 실현]]의 정의에 의해 $\operatorname{conv}_K \sigma = \operatorname{conv}\{e_{K,v} : v \in \sigma\}$이고, [[geometric-simplex|기하적 단체]]의 (1)의 (i)에 의해 이것은 $\{e_{K,v} : v \in \sigma\}$를 품는 볼록집합이므로 공집합이 아니다. (2)에 의해 $\mathbb{R}^{n_K}$의 부분공간 위상으로 축약가능하다. $\operatorname{conv}_K \sigma \subseteq X_K$이고 $X_K$의 위상은 $\mathbb{R}^{n_K}$의 부분공간 위상이므로, [[subspace-topology]]의 (4)에 의해 $\operatorname{conv}_K \sigma$가 $X_K$에서 받는 부분공간 위상은 $\mathbb{R}^{n_K}$에서 받는 것과 같다.

(ii) 뿔 조건의 정의에 의해 $w \in V(K)$이므로 $K \ne \emptyset$이다. $x \in X_K$이고 $t \in [0, 1]$이라 하자. [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $\rho = \operatorname{car}_K(x) \in K$이고, 뿔 조건에 의해 $\tau = \rho \cup \{w\} \in K$이다. $\rho \subseteq \tau$이므로 같은 항목의 (2)의 (ii)에 의해 $x \in \operatorname{conv}_K \tau$이다. $w \in \tau$이므로 [[geometric-simplex|기하적 단체]]의 (1)의 (i)에 의해 $e_{K,w} \in \operatorname{conv}_K \tau$이다. $\operatorname{conv}_K \tau$는 같은 항목의 (1)의 (i)에 의해 볼록이므로 $(1 - t)x + t\,e_{K,w} \in \operatorname{conv}_K \tau$이고, $\operatorname{conv}_K \tau \subseteq X_K$이다. [[geometric-realization|기하적 실현]]의 (2)의 (iv)에 의해 $e_{K,w} \in X_K$이므로 $X_K$와 $p = e_{K,w}$는 (1)의 가정을 만족하고($n = n_K$), (1)의 (iii)에 의해 $X_K$는 축약가능하다. 여기서 (1)이 $X_K$에 주는 위상은 $\mathbb{R}^{n_K}$의 부분공간 위상이고, 이것이 실현의 위상이다.

(iii) [[cone-is-acyclic|뿔 연산자와 뿔의 비순환성]]의 (5)에 의해 $V$ 위의 꽉 찬 단체는 $V$의 모든 꼭짓점에서 뿔 조건을 만족하고, $V \ne \emptyset$이므로 그런 꼭짓점이 있다. 같은 항목의 (4)에 의해 $\operatorname{Cone}_w(K)$는 꼭짓점 $w$에서 뿔 조건을 만족하고, 이것은 $K$가 빈 복합체이어도 그렇다. 두 경우 모두 (ii)에 의해 실현은 축약가능하다.

(iv) [[contractible-space|축약가능한 공간]]의 (2)에 의해 축약가능한 공간은 경로연결 공간이다.
:::

## 예시와 반례

:::example[두 점의 뿔]
$K = \{\{0\}, \{1\}\}$은 떨어진 두 꼭짓점이고, $w = 2$로 둔 뿔은
$$
\begin{aligned}
C &= \operatorname{Cone}_2(K) \\
&= \{\{0\}, \{1\}, \{2\}, \{0, 2\}, \{1, 2\}\}
\end{aligned}
$$
이다. $m_C = 0$, $n_C = 3$이므로 $e_{C,0} = (1, 0, 0)$, $e_{C,1} = (0, 1, 0)$, $e_{C,2} = (0, 0, 1)$이고, $X_C$는 $e_{C,0}$과 $e_{C,2}$를 잇는 선분과 $e_{C,1}$과 $e_{C,2}$를 잇는 선분의 합집합입니다. (4)의 (ii)의 $F$는 $F(x, t) = (1 - t)x + t(0, 0, 1)$입니다. 첫째 선분의 점 $x = (s, 0, 1 - s)$($0 \le s \le 1$)에서는
$$
\begin{aligned}
F(x, t) = \bigl(&(1 - t)s,\ 0, \\
&(1 - t)(1 - s) + t\bigr)
\end{aligned}
$$
이고, 좌표가 $0$ 이상이며 합이 $(1 - t)s + (1 - t)(1 - s) + t = 1$이고 운반 집합이 $\{0, 2\}$에 들어서 같은 선분 위에 있습니다. 둘째 선분도 같습니다. 그래서 $X_C$는 축약가능합니다. [[path-components-of-a-realization|실현의 경로 성분]]의 (5)에 의해 $X_K$의 경로 성분은 두 개이지만, 뿔을 씌운 $X_C$는 경로연결입니다.
:::

:::example[볼록이 아닌 L 자]
$\mathbb{R}^2$에서 $A = \{(a, 0) : 0 \le a \le 1\}$과 $B = \{(0, b) : 0 \le b \le 1\}$의 합집합을 $S$라 하고 $p = (0, 0)$이라 합시다. $x = (a, 0) \in A$이면 $(1 - t)x + tp = ((1 - t)a, 0)$이고 $0 \le (1 - t)a \le 1$이므로 $A$에 들고, $B$의 점도 같습니다. 그래서 (1)에 의해 $S$는 축약가능합니다. 그런데 $(1, 0)$, $(0, 1) \in S$의 중점 $(1/2, 1/2)$는 두 좌표가 모두 $0$이 아니어서 $S$에 들지 않으므로 $S$는 볼록이 아닙니다. 또 $p$ 대신 $(1, 0)$을 잡으면 $x = (0, 1)$, $t = 1/2$에서 같은 점 $(1/2, 1/2)$가 나와 (1)의 조건이 깨집니다. 조건을 만족하는 점이 하나만 있어도 됩니다.
:::

:::counterexample[원점을 뺀 평면에는 선분이 모이는 점이 없다]
$S = \mathbb{R}^2 - \{(0, 0)\}$이라 합시다. $p \in S$를 어떻게 잡아도 $x = -p$는 영벡터가 아니므로 $S$에 들고, $t = 1/2$에서
$$
\tfrac{1}{2}(-p) + \tfrac{1}{2}p = (0, 0) \notin S
$$
입니다. 따라서 $S$의 어느 점도 (1)의 조건을 만족하지 않고, 특히 $S$는 볼록이 아닙니다. 이 항목의 방법은 $S$에 쓸 수 없고, 이 항목은 $S$가 축약가능한지를 판정하지 않습니다. 직선으로 모으는 호모토피가 집합을 벗어나는 것은 그 집합이 축약가능하지 않다는 뜻이 아닙니다.
:::

## 확인 질문

:::check[빈 복합체의 뿔]
$w$가 정수일 때 $\operatorname{Cone}_w(\emptyset)$의 실현은 무엇이고, (4)의 (iii)은 그것에 대해 무엇을 말하나요?
---
[[simplicial-complex-examples|단체 복합체의 예]]의 (4)의 (iv)에 의해 $\operatorname{Cone}_w(\emptyset) = \{\{w\}\}$입니다. 꼭짓점이 $w$ 하나이므로 $m = w$, $n = 1$이고 실현은 $\mathbb{R}^1$의 한 점 집합 $\{e_1\}$입니다. (4)의 (iii)에 의해 이것은 축약가능하고, 실제로 $F(x, t) = x$가 (1)의 호모토피입니다. 빈 복합체 자신의 실현 $\emptyset$은 (3)과 같은 까닭으로 축약가능하지 않습니다.
:::

:::check[선분 하나를 한쪽 끝으로]
$V = \{0, 1\}$ 위의 꽉 찬 단체의 실현을 꼭짓점 $1$로 모으는 $F$를 좌표로 쓰고, 값이 실현에 드는지 확인하세요.
---
$m = 0$, $n = 2$이고 실현은 $\{(s, 1 - s) : 0 \le s \le 1\}$, $e_{K,1} = (0, 1)$입니다.
$$
\begin{aligned}
&F((s, 1 - s), t) \\
&= \bigl((1 - t)s,\ 1 - (1 - t)s\bigr)
\end{aligned}
$$
이고 $0 \le (1 - t)s \le 1$이므로 실현에 듭니다. $t = 0$이면 $(s, 1 - s)$, $t = 1$이면 $(0, 1)$입니다.
:::

:::check[삼각형의 테두리]
$K$를 $\{0, 1, 2\}$ 위의 단체의 둘레라 할 때, (4)의 (ii)를 꼭짓점 $0$에서 쓸 수 있나요? 점 $p = e_{K,0}$은 (1)의 조건을 만족하나요?
---
둘 다 아닙니다. $\rho = \{1, 2\} \in K$이지만 $\rho \cup \{0\} = \{0, 1, 2\} \notin K$이므로 뿔 조건이 깨집니다. 좌표로는 $e_{K,0} = (1, 0, 0)$이고 $x = (0, 1/2, 1/2) \in \operatorname{conv}_K\{1, 2\} \subseteq X_K$에서
$$
\tfrac{1}{2}x + \tfrac{1}{2}e_{K,0} = (\tfrac{1}{2}, \tfrac{1}{4}, \tfrac{1}{4})
$$
의 운반 집합이 $\{0, 1, 2\} \notin K$이어서 [[geometric-realization|기하적 실현]]의 (2)의 (i)에 의해 $X_K$에 들지 않습니다. 꼭짓점 $1$, $2$도 같습니다. 이것은 이 방법이 통하지 않는다는 것일 뿐이고, 이 항목은 $X_K$가 축약가능한지 판정하지 않습니다.
:::
