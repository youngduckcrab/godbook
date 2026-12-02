---
title: 연결 열린집합에서 전미분이 0 이면 상수
title_en: Zero Total Derivative on a Connected Open Set
aliases: [전미분이 0 인 사상, 전미분이 같은 두 사상, 다변수 함수의 도함수가 0 이면 상수, zero derivative on a connected open set, maps with zero total derivative]
kind: theorem
field: real-analysis
msc: ["26B05"]
level: undergrad
summary: "ℝⁿ 의 열린집합 U 위에서 미분가능한 사상의 전미분이 모든 점에서 영사상이면, U 에 든 열린 공 위에서 상수이고, U 가 연결이면 U 전체에서 상수이다. 따라서 연결 열린집합 위에서 전미분이 같은 두 사상은 상수만큼 차이가 난다. 서로 떨어진 두 공의 합집합에서는 공마다 다른 상수인 사상이 있어 연결이 필요하다."
requires: [real-number-arithmetic, order-properties-of-reals, vector-space-basic-properties, standard-basis, linear-maps-form-a-vector-space, linear-map-examples, standard-inner-product, norm-in-inner-product-space, triangle-inequality-for-norm, open-ball, open-ball-is-open, open-set-in-metric-space, topology-examples, connected-space, euclidean-metric-on-rn, rn-identifications-and-concatenation, convex-set, operator-norm, total-derivative, differentiation-rules-in-rn, total-derivative-examples, mean-value-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "8.4절 8.4.1소절 Bounding the derivative, Corollary 8.4.4 와 그 증명 (p.47); 8.4.3소절 연습문제 8.4.8 (p.50)"
    checked: original
    note: "(2)는 출처 Corollary 8.4.4(p.47: 열린 연결집합 U 위에서 미분가능한 f : U → ℝᵐ 의 f′ 이 모든 점에서 0 이면 f 는 상수)와 같은 진술이다. 출처의 증명은 이 항목과 같은 길이다. 공은 볼록이므로 Proposition 8.4.2 에 의해 공 위에서 상수이고, 그래서 f⁻¹(c) 가 열려 있으며, U′ = f⁻¹(c₀) 와 U″ = f⁻¹(ℝᵐ ∖ {c₀}) 이 서로소인 열린집합이어서 U 가 연결이면 U″ = ∅ 이다. 출처는 U″ 이 열려 있다는 근거로 f 의 연속을 들고(p.47 'As f is also continuous'), 이 항목은 U″ 의 점마다 공 위에서 상수라는 것으로 보인다. (3)은 출처 연습문제 8.4.8(p.50: ℝⁿ 위의 미분가능한 두 실숫값 함수의 도함수가 모든 점에서 같고 0 에서 값이 같으면 어디서나 같음을 보여라)을 연결 열린집합과 ℝᵐ 값으로 넓힌 것이고, 예시 '전미분으로 함수를 찾기'는 그 연습문제를 ‖x‖² 와 0 에서의 값으로 쓴 것과 같은 발상이다. 이 사이트 복소해석 강의의 '영역과 도함수가 0 인 함수'의 (3)은 복소평면의 연결 열린집합(그 항목의 '영역') 위의 정칙함수에 대한 같은 꼴의 진술이고, 이 항목은 '영역'이라는 낱말을 쓰지 않는다."
  - ref: lebl-basic-analysis
    loc: "4.2절 4.2.4소절 Applications, Proposition 4.2.6 (p.165); 4.2.6소절 연습문제 4.2.8 (p.169); 7.5절 7.5.6소절 연습문제 7.5.1 (p.293)"
    checked: original
    note: "출처 Proposition 4.2.6(p.165)은 구간 위의 미분가능한 실함수의 도함수가 0 이면 상수라는 것으로, (2)의 한 변수판이다. 출처 연습문제 4.2.8(p.169)은 열린구간 위에서 도함수가 같은 두 함수가 상수만큼 차이 난다는 것을 보이라고 하며 (3)의 한 변수판이다. 출처 연습문제 7.5.1(p.293)은 연결인 거리공간에서 ℕ 으로 가는 연속함수가 상수임을 보이고 b) 연결이 아니면 상수가 아닌 예를 찾으라고 하며, (5)는 그 b) 와 같은 발상이다."
  - ref: trench-real-analysis
    loc: "5.4 The Chain Rule and Taylor's Theorem, Corollary 5.4.6 과 그 증명, trench_real_analysis.tex:24662–24695; 5.1 Structure of ℝⁿ, Definition 5.1.21, tex:21100–21104"
    checked: original
    note: "출처 Corollary 5.4.6(tex:24662)은 열린 영역 S 에서 편도함수 f_{x_1}, …, f_{x_n} 이 모두 0 이면 f 가 S 에서 상수라고 한다. 출처의 영역(Definition 5.1.21)은 열린 연결집합에 그 경계의 일부를 붙인 것이다. 출처의 증명은 열린 영역이 꺾은선으로 이어진다는 Theorem 5.1.20 으로 두 점을 꺾은선으로 잇고, 선분마다 Theorem 5.4.5(이 사이트의 볼록집합 위의 평균값 부등식의 (3)과 같은 등식)를 쓴다. 출처의 진술은 미분가능을 가정하지 않고, 증명은 Theorem 5.4.5 의 미분가능 가정을 따로 확인하지 않는다(편도함수가 모두 0 이면 연속이므로 출처 Theorem 5.3.10 에 의해 미분가능하다). 증명에 적힌 'f_{x_i}(X̃_i) = f_{x_2}(X̃_i) = ⋯' 의 첫 항은 f_{x_1} 이어야 하고, 같은 증명에서 n 이 차원과 꺾은선의 점의 개수로 함께 쓰인다. 이 항목은 꺾은선 대신 연결의 정의로 증명한다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(Trench Cor 5.4.6 메모 대조, 경계 문장). 자기 검토에서 경계 경우의 설명 문장 6건과 메모 4건을 고쳤다."
added: 2026-12-02
---

:::statement
$m$, $n$은 자연수이다. $\mathbb{R}^n$, $\mathbb{R}^m$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 열린집합은 [[open-set-in-metric-space]]의 것이고, 열린 공 $B(c, r)$는 [[open-ball]]의 것이며, 연결 부분집합은 [[connected-space|연결공간]]의 것이다. $U$가 $\mathbb{R}^n$의 열린집합이면서 연결 부분집합일 때 $U$를 **연결 열린집합**이라 한다. 미분가능, 전미분 $Df(x)$, 실숫값 함수의 미분가능과 그 벡터는 [[total-derivative|전미분]]의 것이고, 영사상 $o$는 [[linear-map-examples|선형사상의 예]]의 것이다. 사상 $f : U \to \mathbb{R}^m$이 **상수**라는 것은 $U$의 모든 점 $x$, $x'$에서 $f(x) = f(x')$라는 뜻이다($U = \emptyset$이면 따질 점이 없다). 아래에서 $U$는 $\mathbb{R}^n$의 열린집합이다.

1. (공 위에서) $f : U \to \mathbb{R}^m$이 $U$에서 미분가능하고 모든 $x \in U$에서 $Df(x) = o$라 하자. $c \in \mathbb{R}^n$, $r > 0$이고 $B(c, r) \subseteq U$이면 모든 $x \in B(c, r)$에서 $f(x) = f(c)$이다.
2. (연결 열린집합 위에서) $U$가 연결 열린집합이고, $f : U \to \mathbb{R}^m$이 $U$에서 미분가능하며 모든 $x \in U$에서 $Df(x) = o$이면 $f$는 상수이다.
3. (전미분이 같은 두 사상) $U$가 연결 열린집합이고, $f, g : U \to \mathbb{R}^m$이 $U$에서 미분가능하며 모든 $x \in U$에서 $Df(x) = Dg(x)$이면, 어떤 $b \in \mathbb{R}^m$이 있어 모든 $x \in U$에서 $f(x) = g(x) + b$이다.
4. (실숫값 함수) $U$가 연결 열린집합이고, $\varphi : U \to \mathbb{R}$가 $U$에서 미분가능하며 모든 $x \in U$에서 $\varphi$의 벡터가 $0_{\mathbb{R}^n}$이면 $\varphi$는 상수이다. 곧 $U$의 모든 점 $x$, $x'$에서 $\varphi(x) = \varphi(x')$이다.
5. (연결이 필요하다) $e_1$을 $\mathbb{R}^n$과 $\mathbb{R}^m$의 [[standard-basis|표준기저]]의 첫째 원소라 하자. $V = B(0_{\mathbb{R}^n}, 1) \cup B(3e_1, 1)$은 $\mathbb{R}^n$의 열린집합이고 두 공은 서로소이다. $B(0_{\mathbb{R}^n}, 1)$의 점에서 $0_{\mathbb{R}^m}$, $B(3e_1, 1)$의 점에서 $e_1$인 사상 $f : V \to \mathbb{R}^m$은 $V$에서 미분가능하고 모든 $x \in V$에서 $Df(x) = o$이지만 상수가 아니다. 따라서 (2)에서 $U$가 연결이라는 가정을 뺄 수 없고, $V$는 연결 부분집합이 아니다.
:::

:::english
Let $m$ and $n$ be natural numbers. Give $\mathbb{R}^n$ and $\mathbb{R}^m$ the standard inner product, its norm $\lVert \cdot \rVert$, the euclidean metric and its metric topology. Open sets, open balls $B(c, r)$ and connected subsets are as in the respective entries. When $U$ is both an open subset and a connected subset of $\mathbb{R}^n$, we call $U$ a **connected open set**. Differentiability, the total derivative $Df(x)$, and differentiability of a real-valued function with its vector are as in the total derivative entry, and the zero map $o$ is that of the entry on examples of linear maps. A map $f : U \to \mathbb{R}^m$ is **constant** if $f(x) = f(x')$ for all points $x$, $x'$ of $U$ (if $U = \emptyset$ there is nothing to check). Below, $U$ is an open subset of $\mathbb{R}^n$.

1. (On balls) Let $f : U \to \mathbb{R}^m$ be differentiable on $U$ with $Df(x) = o$ for all $x \in U$. If $c \in \mathbb{R}^n$, $r > 0$ and $B(c, r) \subseteq U$, then $f(x) = f(c)$ for all $x \in B(c, r)$.
2. (On connected open sets) If $U$ is a connected open set and $f : U \to \mathbb{R}^m$ is differentiable on $U$ with $Df(x) = o$ for all $x \in U$, then $f$ is constant.
3. (Two maps with the same total derivative) If $U$ is a connected open set and $f, g : U \to \mathbb{R}^m$ are differentiable on $U$ with $Df(x) = Dg(x)$ for all $x \in U$, then there is $b \in \mathbb{R}^m$ such that $f(x) = g(x) + b$ for all $x \in U$.
4. (Real-valued functions) If $U$ is a connected open set and $\varphi : U \to \mathbb{R}$ is differentiable on $U$ with vector $0_{\mathbb{R}^n}$ at every $x \in U$, then $\varphi$ is constant, that is, $\varphi(x) = \varphi(x')$ for all points $x$, $x'$ of $U$.
5. (Connectedness is needed) Let $e_1$ be the first element of the standard basis of $\mathbb{R}^n$ and of $\mathbb{R}^m$. The set $V = B(0_{\mathbb{R}^n}, 1) \cup B(3e_1, 1)$ is open in $\mathbb{R}^n$, and the two balls are disjoint. The map $f : V \to \mathbb{R}^m$ that is $0_{\mathbb{R}^m}$ at the points of $B(0_{\mathbb{R}^n}, 1)$ and $e_1$ at the points of $B(3e_1, 1)$ is differentiable on $V$ with $Df(x) = o$ for all $x \in V$, but it is not constant. Hence the assumption that $U$ is connected cannot be dropped from (2), and $V$ is not a connected subset.
:::

## 직관

건물의 바닥을 생각해 봅시다. 어디를 디뎌도 바닥이 평평하다면, 방과 복도로 이어진 건물 안 어디로 걸어가도 높이가 변하지 않습니다. 그러나 떨어져 있는 두 건물은 각자 평평해도 서로 높이가 다를 수 있습니다. 전미분이 $0$이라는 것이 "어디서나 평평하다"이고, 건물이 이어져 있다는 것이 연결입니다.

증명은 두 단계입니다. 먼저 공은 볼록이므로 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]을 $M = 0$으로 쓰면 공 위에서 상수입니다((1)). 그다음 한 점의 값과 같은 값을 갖는 점 전체와 다른 값을 갖는 점 전체가 모두 열린집합이라는 것을 보이면, 연결의 정의에 의해 둘 중 하나는 비어 있습니다((2)). 두 단계 어디에도 $U$ 전체가 볼록일 필요는 없습니다.

양수 $M$에 대하여 전미분의 크기가 $M$ 이하라는 약한 가정에서는 연결만으로 부족합니다. [[mean-value-inequality-needs-convexity|볼록이 아닌 집합에서 평균값 부등식이 깨지는 예]]의 $U$는 연결이지만 $\lVert f(p) - f(q) \rVert \le M \lVert p - q \rVert$인 상수 $M$이 없습니다. "값이 같다"는 공에서 공으로 옮겨 가도 그대로이지만, 부등식의 어림은 돌아가는 길의 길이만큼 쌓이기 때문입니다.

## 증명

:::idea
(1)은 공이 볼록이라는 것과 평균값 부등식의 $M = 0$인 경우이다. (2)는 한 점 $p_0$을 잡아 $f$의 값이 $f(p_0)$인 점 전체 $A$와 그렇지 않은 점 전체 $A'$이 둘 다 열린집합임을 (1)로 보이고, 연결의 정의로 $A' = \emptyset$을 얻는다.
:::

:::hint
$x \in A'$이면 $B(x, r) \subseteq U$인 공 위에서 $f$의 값은 모두 $f(x)$이고, $f(x) \ne f(p_0)$입니다.
:::

:::hint
(3)은 $f$에서 $g$를 뺀 사상의 전미분이 $o$라는 것입니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호, "노름 (n)"은 [[norm-in-inner-product-space|내적공간의 노름]]의 번호, "전미분 (n)"은 [[total-derivative|전미분]]의 번호, "연결 (n)"은 [[connected-space|연결공간]]의 번호, "평균값 (n)"은 [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 번호이다. [[topology-examples]]의 (4)에 의해 $\mathbb{R}^n$의 부분집합이 거리위상에서 열린 것은 정확히 [[open-set-in-metric-space]]의 뜻으로 열린집합일 때이다.

**(1).** [[operator-norm|선형사상의 연산자 노름]]의 (3)에 의해 $\lVert o \rVert_{\mathrm{op}} = 0$이다. 따라서 모든 $x \in B(c, r)$에서 $\lVert Df(x) \rVert_{\mathrm{op}} = 0 \le 0$이다. 평균값 (4)를 $A = B(c, r)$, $T = o$, $M = 0$에 쓰면 $B(c, r)$의 모든 점 $p$, $q$에서 $\lVert f(q) - f(p) \rVert \le 0 \cdot \lVert q - p \rVert = 0$이다. [[open-ball]]의 (1)에 의해 $c \in B(c, r)$이므로 $p = c$, $q = x$로 두면 노름 (1)에 의해 $\lVert f(x) - f(c) \rVert = 0$이고 $f(x) - f(c) = 0_{\mathbb{R}^m}$, 곧 $f(x) = f(c)$이다((B12)).

**(2).** $U = \emptyset$이면 따질 점이 없다. $U \ne \emptyset$이면 점 $p_0 \in U$를 하나 잡고
$$
\begin{aligned}
A &= \{x \in U : f(x) = f(p_0)\}, \\
A' &= \{x \in U : f(x) \ne f(p_0)\}
\end{aligned}
$$
로 둔다. $A \cap A' = \emptyset$이고 $A \cup A' = U$이며 $p_0 \in A$이다.

$A$는 열린집합이다. $x \in A$이면 $U$가 열린집합이므로 $B(x, r) \subseteq U$인 $r > 0$이 있고, (1)에 의해 모든 $y \in B(x, r)$에서 $f(y) = f(x) = f(p_0)$이므로 $B(x, r) \subseteq A$이다. 같은 이유로 $A'$도 열린집합이다. $x \in A'$이면 $B(x, r) \subseteq U$인 $r > 0$이 있고, (1)에 의해 모든 $y \in B(x, r)$에서 $f(y) = f(x) \ne f(p_0)$이므로 $B(x, r) \subseteq A'$이다.

$U$는 $\mathbb{R}^n$의 연결 부분집합이고, $A$, $A'$은 $\mathbb{R}^n$의 열린집합이며 $U \subseteq A \cup A'$, $A \cap A' \cap U = \emptyset$이다. 연결 (4)의 (i)에 의해 $U \subseteq A$이거나 $U \subseteq A'$이다. $p_0 \in U$이고 $p_0 \notin A'$이므로 $U \subseteq A$이다. 따라서 모든 $x \in U$에서 $f(x) = f(p_0)$이고, $U$의 모든 점 $x$, $x'$에서 $f(x) = f(p_0) = f(x')$이다.

**(3).** $x \in U$에서의 값이 $f(x) + (-1)g(x)$인 사상 $k : U \to \mathbb{R}^m$은 [[differentiation-rules-in-rn|전미분의 규칙]]의 (1)에 의해 $U$에서 미분가능하고 $Dk(x) = Df(x) + (-1)Dg(x) = Df(x) - Dg(x) = o$이다((B5), (B12)). (2)에 의해 $k$는 상수이다. $U = \emptyset$이면 $b = 0_{\mathbb{R}^m}$으로 두면 된다. $U \ne \emptyset$이면 점 $p_0 \in U$를 잡아 $b = k(p_0)$으로 두면, 모든 $x \in U$에서 $f(x) - g(x) = k(x) = b$이므로 $f(x) = g(x) + b$이다.

**(4).** $\varphi e_1 : U \to \mathbb{R}^1$은 $U$에서 미분가능하고, 전미분 (5)의 (ii)에 의해 모든 $x \in U$와 $h \in \mathbb{R}^n$에서 $D(\varphi e_1)(x)h = \langle 0_{\mathbb{R}^n}, h \rangle e_1 = 0 e_1 = 0_{\mathbb{R}^1}$이다((B3)). 곧 $D(\varphi e_1)(x) = o$이다. (2)에 의해 $U$의 모든 점 $x$, $x'$에서 $\varphi(x)e_1 = \varphi(x')e_1$이다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)에 의해 $t$에서의 값이 $te_1$인 함수는 전단사이므로 $\varphi(x) = \varphi(x')$이다.

**(5).** [[standard-inner-product|표준내적]]의 (2)에 의해 $\langle e_1, e_1 \rangle = 1$이므로 노름 (2)에 의해 $\lVert e_1 \rVert = 1$이고, 노름 (3)에 의해 $\lVert 3e_1 \rVert = 3$이다. $z$가 두 공에 모두 든다면 [[triangle-inequality-for-norm|노름의 삼각부등식]]과 노름 (3)에 의해
$$
\begin{aligned}
3 = \lVert 3e_1 \rVert &\le \lVert z \rVert + \lVert 3e_1 - z \rVert \\
&< 1 + 1 = 2
\end{aligned}
$$
이어서 $2 < 3$(순서 (1)의 (i))에 어긋난다. 따라서 두 공은 서로소이고 $f$는 잘 정해진다. [[open-ball-is-open|열린 공은 열린집합]]의 (1)에 의해 두 공은 열린집합이다. $x \in V$이면 $x$가 든 공 $W$에 대하여 $B(x, s) \subseteq W \subseteq V$인 $s > 0$이 있으므로 $V$는 열린집합이다.

$x \in B(0_{\mathbb{R}^n}, 1)$이라 하자. 값이 늘 $0_{\mathbb{R}^m}$인 사상 $\kappa : \mathbb{R}^n \to \mathbb{R}^m$은 전미분 (3)에 의해 모든 점에서 미분가능하고 전미분이 $o$이다. $\kappa$는 열린집합 $W = B(0_{\mathbb{R}^n}, 1) \subseteq V$의 모든 점에서 $f$와 같으므로 전미분 (4)의 (ii)에 의해 $f$는 $x$에서 미분가능하고 $Df(x) = o$이다. $x \in B(3e_1, 1)$이면 값이 늘 $e_1$인 사상으로 같은 논법을 쓴다. 끝으로 $0_{\mathbb{R}^n} \in V$, $3e_1 \in V$에서 $f$의 값은 $0_{\mathbb{R}^m}$과 $e_1$이고, $e_1$의 $1$에서의 값은 $1 \ne 0$이므로 $f$는 상수가 아니다. $V$가 연결 부분집합이라면 (2)에 의해 $f$가 상수여야 하므로, $V$는 연결 부분집합이 아니다.
:::

## 예시와 반례

:::example[전미분으로 함수를 찾기]
$\varphi : \mathbb{R}^n \to \mathbb{R}$가 미분가능하고 모든 점 $x$에서 그 벡터가 $2x$라 합시다. [[total-derivative-examples|전미분의 예]]의 (1)에 의해 $\psi(x) = \lVert x \rVert^2$의 벡터도 모든 점에서 $2x$이므로, [[total-derivative|전미분]]의 (5)의 (ii)에 의해 $\varphi e_1$과 $\psi e_1$의 전미분은 모든 점에서 같습니다. [[convex-set|볼록집합]]의 (2)의 (i)과 (5)에 의해 $\mathbb{R}^n$은 볼록이므로 연결 부분집합이고, [[open-set-in-metric-space]]의 (1)에 의해 열린집합이므로, (3)에 의해 어떤 $b \in \mathbb{R}^1$이 있어 $\varphi(x)e_1 = \psi(x)e_1 + b$입니다. $b = b_1 e_1$이므로 모든 $x$에서 $\varphi(x) = \lVert x \rVert^2 + b_1$입니다. 예를 들어 $\varphi(0_{\mathbb{R}^n}) = 5$이면 $b_1 = 5$이고 $\varphi(x) = \lVert x \rVert^2 + 5$입니다.
:::

## 확인 질문

:::check[연결 열린집합 $U$ 위의 사상 $f : U \to \mathbb{R}^m$의 전미분이 모든 점에서 같은 선형사상 $T$이면 $f$는 어떤 꼴인가?]
[[total-derivative|전미분]]의 (3)에 의해 $x$에서의 값이 $Tx$인 사상을 $U$로 제한한 사상의 전미분도 모든 점에서 $T$입니다. (3)에 의해 어떤 $b \in \mathbb{R}^m$이 있어 모든 $x \in U$에서 $f(x) = Tx + b$입니다. 곧 전미분이 일정한 사상은 연결 열린집합 위에서 아핀 사상뿐입니다.
:::

:::check[(5)의 $V$ 위에서 모든 점의 벡터가 $0$인 실숫값 함수는 값을 몇 개까지 가질 수 있는가?]
두 개까지입니다. 그런 함수 $\varphi$에 대하여 $\varphi e_1$의 전미분은 모든 점에서 $o$이고, 두 공은 각각 $V$에 포함되므로 (1)을 $\varphi e_1$에 쓰고 (4)의 증명처럼 $\mathbb{R}^1$에서 $\mathbb{R}$로 옮기면 $\varphi$는 $B(0_{\mathbb{R}^n}, 1)$ 위에서 $\varphi(0_{\mathbb{R}^n})$, $B(3e_1, 1)$ 위에서 $\varphi(3e_1)$으로 일정합니다. $V$의 점은 이 두 공 가운데 하나에 들기 때문입니다. 두 값은 실제로 다를 수 있습니다. $m = 1$로 둔 (5)의 사상을 $\varphi e_1$로 쓰면 $\varphi$는 첫째 공에서 $0$, 둘째 공에서 $1$이고, 모든 점에서 $D(\varphi e_1)(x) = o$이므로 그 벡터 $a$는 모든 $h$에서 $\langle a, h \rangle = 0$을 만족하며 $h = a$로 두면 $a = 0_{\mathbb{R}^n}$입니다([[standard-inner-product|표준내적]]의 (1)).
:::
