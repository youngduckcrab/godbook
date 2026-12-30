---
title: ℝⁿ 의 사드 정리
title_en: Sard's Theorem in Euclidean Space
aliases: [사드 정리, 사드의 정리, Sard's theorem]
kind: theorem
field: real-analysis
msc: ["58K05", "26B10"]
level: undergrad
summary: "열린집합 U ⊆ ℝⁿ 위의 매끄러운 사상 f : U → ℝᵖ 에서, 전미분이 전사가 아닌 점들의 상은 ℝᵖ 의 영집합이고 그 여집합은 조밀하다. U 의 콤팩트 부분집합에 든 그런 점들의 상은 콤팩트이고 부피가 0 이다."
requires: [euclidean-metric-on-rn, k-times-continuously-differentiable, total-derivative, set-of-content-zero, null-set-in-rn, dense-subset, compact-space, rank-and-nullity, null-sets-and-content-zero, closed-box-in-rn, partition-of-a-box, rules-for-k-times-continuously-differentiable-maps, jacobian-matrix, heine-borel-in-rn, rn-identifications-and-concatenation, distance-to-a-set, slices-of-content-zero, linear-map-determined-by-basis, operator-norm-properties, invertible-linear-maps, closed-subset-of-compact, subspace-and-continuity, continuous-image-of-compact, archimedean-property, inverse-function-theorem, k-times-differentiable-inverse-function-theorem, chain-rule-for-total-derivative, iterated-integrals-on-a-box, mean-value-inequality, continuity-of-maps-into-rn, interior-and-closure, dimension, rationals-are-countable]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "5.10절, Theorem 5.27, Corollary 5.28 과 'Easy special cases' (p.115–116), Theorem 5.29 와 그 앞뒤의 글 (p.116)"
    checked: original
    note: "Benedetti 는 매끄러운 다양체 사이의 매끄러운 사상에 대해 임계점의 상이 negligible 이라고 진술하고(Theorem 5.27), 증명은 싣지 않고 다른 책을 가리킨다. 여집합이 조밀하다는 것은 Corollary 5.28 이다. 이 항목은 ℝⁿ 의 열린집합에서 ℝᵖ 로 가는 사상만 다루고, 콤팩트 부분집합마다 상이 부피 0 이라는 꼴 (1)을 앞에 둔다. 'negligible'은 르베그 측도 0 이고, 이 항목은 그 대신 상자열로 정한 'ℝᵖ 의 영집합'을 쓴다. (4)의 경우를 Benedetti 는 f 를 M × ℝ^(n−m) 의 사상으로 늘려 따로 보이고, 이 항목은 (1), (2)에서 끌어낸다. 증명은 널리 알려진 증명의 길(편도함수가 어느 차수까지 0 인지로 점을 나누는 것)을 이 사이트의 도구에 맞게 고쳐 쓴 것이다."
  - ref: allcock-shivkumar-differential-topology
    loc: "1.5절, Theorem 1.5.1 과 그 옆의 메모 (p.14)"
    checked: original
    note: "다양체 사이의 매끄러운 사상의 임계값의 집합이 measure 0 이라는 진술이고, 증명은 없다. 모든 점이 임계점인데 임계값은 하나뿐인 상수 사상이 옆의 메모에 있고, 이 항목의 확인 질문 'f(C_f) 가 ℝᵖ 의 영집합이면 C_f 도 ℝⁿ 의 영집합인가?'가 같은 사상을 쓴다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
$n$, $p$는 자연수이다. $\mathbb{R}^n$과 $\mathbb{R}^p$에는 [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]와 그 거리위상을 준다. $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이고, 전미분 $Df(x)$는 [[total-derivative|전미분]]의 것이다. 부피가 $0$인 집합은 [[set-of-content-zero|부피가 0 인 집합]], $\mathbb{R}^p$의 영집합은 [[null-set-in-rn|ℝⁿ 의 영집합]], 조밀한 부분집합은 [[dense-subset]], 콤팩트 부분집합은 [[compact-space]]의 것이다.

$U$는 $\mathbb{R}^n$의 열린집합이고 $f : U \to \mathbb{R}^p$는 모든 자연수 $k$에서 $k$번 연속미분가능하다고 하자. 이 항목에서는 이것을 줄여서 $f$가 매끄럽다고 하고, 실숫값 함수에도 같은 말을 쓴다. 매끄러운 $f$는 $U$의 모든 점에서 미분가능하므로
$$
\begin{aligned}
C_f = \{&x \in U : Df(x) : \mathbb{R}^n \to \mathbb{R}^p \\
&\text{가 전사가 아니다}\}
\end{aligned}
$$
로 둔다. [[rank-and-nullity|계수와 퇴화차수]]의 (3), (5)에 의해 $x \in C_f$인 것은 정확히 $\operatorname{rank} Df(x) < p$일 때이다.

다음이 성립한다.

1. (콤팩트 집합 위에서) $K \subseteq U$가 콤팩트이면 $C_f \cap K$와 $f(C_f \cap K)$는 콤팩트이고, $f(C_f \cap K)$는 부피가 $0$이다.
2. (사드 정리) $f(C_f)$는 $\mathbb{R}^p$의 영집합이다.
3. (여집합) $\mathbb{R}^p - f(C_f)$는 $\mathbb{R}^p$에서 조밀하다. $K \subseteq U$가 콤팩트이면 $\mathbb{R}^p - f(C_f \cap K)$는 $\mathbb{R}^p$에서 조밀한 열린집합이다.
4. (차원이 올라가는 경우) $n < p$이면 $C_f = U$이다. 따라서 이때 $f(U)$는 $\mathbb{R}^p$의 영집합이고, $K \subseteq U$가 콤팩트이면 $f(K)$는 부피가 $0$이다.
:::

:::english
Let $n$, $p$ be natural numbers, let $U$ be an open subset of $\mathbb{R}^n$, and let $f : U \to \mathbb{R}^p$ be smooth, that is, $k$ times continuously differentiable for every natural number $k$. Put
$$
\begin{aligned}
C_f = \{&x \in U : Df(x) : \mathbb{R}^n \to \mathbb{R}^p \\
&\text{is not surjective}\}.
\end{aligned}
$$
Equivalently, $x \in C_f$ exactly when $\operatorname{rank} Df(x) < p$. Then the following hold.

1. (On compact sets) If $K \subseteq U$ is compact, then $C_f \cap K$ and $f(C_f \cap K)$ are compact, and $f(C_f \cap K)$ has content zero.
2. (**Sard's theorem**) $f(C_f)$ is a null set in $\mathbb{R}^p$.
3. (Complement) $\mathbb{R}^p - f(C_f)$ is dense in $\mathbb{R}^p$. If $K \subseteq U$ is compact, then $\mathbb{R}^p - f(C_f \cap K)$ is a dense open subset of $\mathbb{R}^p$.
4. (Raising the dimension) If $n < p$, then $C_f = U$. Hence in this case $f(U)$ is a null set in $\mathbb{R}^p$, and $f(K)$ has content zero for every compact $K \subseteq U$.
:::

## 직관

$C_f$의 점은 흔히 $f$의 임계점이라 부르는 점입니다. $x$가 임계점이면 $x$ 가까이에서 $f$는 $Df(x)$의 상, 곧 $\mathbb{R}^p$보다 차원이 작은 부분공간의 방향으로만 일차로 움직입니다. 그래서 $x$ 둘레의 작은 상자는 얇게 눌린 집합으로 갑니다. 이런 눌린 조각을 모두 모아도 부피가 없다는 것이 사드 정리입니다.

정리가 말하는 것은 임계점의 집합 $C_f$의 크기가 아니라 그 상 $f(C_f)$의 크기입니다. $f$가 상수이면 $U$의 모든 점이 임계점이어서 $C_f$는 클 수 있습니다. 그래도 상은 점 하나입니다.

눌리는 정도는 점마다 다릅니다. $n$이 $p$보다 크면 "일차로 눌린다"는 것만으로 모자랄 수 있습니다. 작은 상자의 개수가 상자가 작아질 때 너무 빨리 늘기 때문입니다. 증명은 임계점을 두 가지로 나눕니다. 편도함수가 낮은 차수에서 $0$이 아닌 점에서는 그 편도함수를 이용해 좌표를 하나 줄입니다. 편도함수가 $n$차까지 모두 $0$인 점에서는 $f$가 아주 평평해서 상자의 개수를 이깁니다. 매끄럽다는 가정은 이렇게 높은 차수의 편도함수를 쓰기 위한 것입니다.

## 증명

:::idea
$n$에 대한 귀납으로 (1)을 보입니다. 임계점을, $1$차부터 $i$차까지의 편도함수가 모두 $0$인 점의 집합 $C_i$로 차례로 걸러 냅니다. $C_i$에 들고 $C_{i+1}$에 들지 않는 점 둘레에서는 역함수 정리로 좌표를 바꿔 $n - 1$차원의 문제로 내려가고, $C_n$에 드는 점은 상자를 세어 처리합니다.
:::

:::hint
$f(C_f \cap K)$는 콤팩트이므로, 부피가 $0$임을 보이려면 영집합임을 보이면 됩니다. 영집합은 열로 늘어놓은 부피 $0$인 집합들의 합집합이어도 되므로, $C_i$에 들고 $C_{i+1}$에 들지 않는 점들을 $C_{i+1}$까지의 거리가 $1/j$ 이상인 콤팩트 조각으로 나눌 수 있습니다.
:::

:::hint
첫째 성분이 $v_1$인 사상 $g$는 첫째 좌표가 $t$인 점을 첫째 좌표가 $t$인 점으로 보냅니다. 상의 $t$에서의 단면은 변수가 하나 적은 사상 $g^t$의 상이고, 단면이 모두 부피 $0$인 콤팩트 집합은 부피가 $0$입니다.
:::

:::hint
$x$에서 $1$차부터 $n$차까지의 편도함수가 모두 $0$이면, 평균값 정리를 거듭 써서 $|f_i(x + h) - f_i(x)| \le c\lVert h \rVert^{n+1}$을 얻습니다. 큰 상자를 $m^n$개로 나누면 상을 덮는 상자들의 부피의 합은 $1/m$의 상수배 이하입니다.
:::

:::proof
"부피 0 ($n$)"은 [[set-of-content-zero]], "영집합 ($n$)"은 [[null-set-in-rn]], "비교 ($n$)"은 [[null-sets-and-content-zero]], "상자 ($n$)"은 [[closed-box-in-rn]], "분할 ($n$)"은 [[partition-of-a-box]]의 번호이다. "차수 ($n$)"은 [[k-times-continuously-differentiable]], "규칙 ($n$)"은 [[rules-for-k-times-continuously-differentiable-maps]], "야코비 ($n$)"은 [[jacobian-matrix]], "하이네–보렐 ($n$)"은 [[heine-borel-in-rn]], "이어 붙이기 ($n$)"은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]], "점과 집합 ($n$)"은 [[distance-to-a-set]], "거리 ($n$)"은 [[euclidean-metric-on-rn]], "단면 ($n$)"은 [[slices-of-content-zero]]의 번호이다. $f$의 성분 함수는 $f_1, \dots, f_p$이다. $A \subseteq \mathbb{R}^{1+q}$의 $t$에서의 단면 $A_t$는 [[slices-of-content-zero|단면이 모두 부피 0 인 콤팩트 집합]]의 것이다.

**준비.**

(가) *매끄러운 사상.* 매끄러운 사상은 차수 (2)의 (iii)에 의해 연속미분가능하고 연속이며, 따라서 모든 점에서 미분가능하다. 사상이 매끄러운 것은 정확히 그 성분 함수가 모두 매끄러울 때이고(차수의 정의), 매끄러운 사상을 열린집합으로 제한한 것(차수 (3)), 매끄러운 사상의 합성(규칙 (5)), 아핀 사상과 좌표 함수(규칙 (1))는 매끄럽다. $w$가 매끄러운 실숫값 함수이면 모든 $j$에서 $\partial_j w$도 매끄럽다. 모든 자연수 $k$에서 $w$가 $k + 1$번 연속미분가능하므로 차수 (2)의 (i)에 의해 $\partial_j w$가 $k$번 연속미분가능하기 때문이다.

(나) *$C_f \cap K$는 콤팩트이다.* $G = U - C_f$가 $\mathbb{R}^n$의 열린집합임을 보인다. $x_0 \in G$라 하자. $Df(x_0)$이 전사이므로 $k \in \{1, \dots, p\}$마다 $Df(x_0)v_k = e_k$인 $v_k \in \mathbb{R}^n$을 잡고, [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)에 의해 $Se_k = v_k$인 선형사상 $S : \mathbb{R}^p \to \mathbb{R}^n$을 잡으면, 같은 항목의 (1)에 의해 $Df(x_0) \circ S$는 항등함수이다. $f$는 연속미분가능하므로 $Df$는 연속이고, [[operator-norm-properties|연산자 노름의 성질과 선형사상의 공간의 거리]]의 (5)의 (ii), (iii)에 의해 $x$에서의 값이 $Df(x) \circ S$인 함수 $U \to L(\mathbb{R}^p, \mathbb{R}^p)$는 연속이다. [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (5)에 의해 가역인 것들의 집합은 열린집합이므로, $\lVert x - x_0 \rVert < \delta$인 모든 $x \in U$에서 $Df(x) \circ S$가 가역인 양수 $\delta$가 있다. 이때 $Df(x)$는 전사이므로 $x \in G$이다. $U$가 열린집합이므로 $\delta$를 줄여 $B(x_0, \delta) \subseteq U$라 해도 되고, 그러면 $B(x_0, \delta) \subseteq G$이다. 따라서 $G$는 열린집합이다. $K \subseteq U$가 콤팩트이면 $C_f \cap K$는 $K$와 닫힌집합 $\mathbb{R}^n - G$의 교집합이므로 [[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (2)에 의해 콤팩트이다.

매끄러운 사상은 연속이므로 [[subspace-and-continuity|부분공간 위상과 연속]]의 (2)와 [[continuous-image-of-compact|콤팩트 공간의 연속 상]]의 (1)에 의해, $U$에 포함된 콤팩트 집합의 $f$에 의한 상은 콤팩트이다. 아래에서 콤팩트 집합의 상이 콤팩트라는 것은 모두 이렇게 얻는다. 특히 $f(C_f \cap K)$는 콤팩트이다.

(다) *부피 $0$인 집합의 열.* $(E_i)$가 $\mathbb{R}^p$의 집합열이고 모든 $E_i$가 부피가 $0$이면 $\bigcup_{i=1}^{\infty} E_i$는 $\mathbb{R}^p$의 영집합이다. 비교 (1)에 의해 $E_i$만으로 정해지는 $E_i$의 상자 덮개열이 있으므로, 그 $k$번째 항을 $B(i, k)$로 정하면 영집합 (4)의 가정이 성립하기 때문이다.

(라) *국소적으로 부피 $0$이면.* $A' \subseteq A$가 $U$에 포함된 콤팩트 집합이고, $A - A'$의 모든 점 $x$에 대하여 $x \in \operatorname{Int} B$이고 $f(B \cap A)$가 부피가 $0$인 $\mathbb{R}^n$의 닫힌 상자 $B$가 있다고 하자. 그러면 $f(A - A')$은 $\mathbb{R}^p$의 영집합이다.

자연수 $j$마다 $A' \ne \emptyset$이면
$$
L_j = \{x \in A : \operatorname{dist}(x, A') \ge 1/j\}
$$
로, $A' = \emptyset$이면 $L_j = A$로 둔다. 점과 집합 (3)에 의해 $L_j$는 콤팩트 집합 $A$와 닫힌집합의 교집합이므로 콤팩트이다. 점과 집합 (1)에 의해 $L_j \subseteq A - A'$이다. $f(B \cap A)$가 부피가 $0$인 닫힌 상자 $B$ 전체에 대한 $\operatorname{Int} B$들의 집합족은 $L_j$를 덮으므로, [[compact-space]]의 (3)에 의해 그런 상자 유한 개 $B_1, \dots, B_N$이 있어 $L_j \subseteq B_1 \cup \dots \cup B_N$이다. $f(L_j)$는 $f(B_1 \cap A), \dots, f(B_N \cap A)$의 합집합에 포함되므로 부피 0 (2)의 (ii)와 (1)의 (i)에 의해 부피가 $0$이다($L_j = \emptyset$이면 부피 0 (1)의 (ii)). $A'$은 닫힌집합이므로 $x \in A - A'$이면 점과 집합 (5)에 의해 $0 < \operatorname{dist}(x, A')$이고, [[archimedean-property|아르키메데스 성질]]의 (3)에 의해 $x \in L_j$인 $j$가 있다. 그래서 $f(A - A') = \bigcup_{j=1}^{\infty} f(L_j)$이고, (다)에 의해 이것은 $\mathbb{R}^p$의 영집합이다.

(마) *좌표 하나를 함숫값으로 바꾸기.* $w : U \to \mathbb{R}$가 매끄럽고 $x \in U$, $j \in \{1, \dots, n\}$이며 $\partial_j w(x) \ne 0$이라 하자. $u \in \mathbb{R}^n$에 $u$의 첫째 좌표와 $j$번째 좌표를 맞바꾼 점을 짝짓는 사상을 $\tau : \mathbb{R}^n \to \mathbb{R}^n$이라 하고($j = 1$이면 항등함수), 사상 $h : U \to \mathbb{R}^n$을
$$
\begin{aligned}
h(u)_1 &= w(u), \\
h(u)_k &= \tau(u)_k \quad (2 \le k \le n)
\end{aligned}
$$
로 정한다($n = 1$이면 첫째 줄만 있다). 그러면 $x \in V \subseteq U$인 열린집합 $V$가 있어 $V' = h(V)$는 $\mathbb{R}^n$의 열린집합이고, $h$는 $V$에서 $V'$으로의 전단사이며, 그 역함수 $h^{-1} : V' \to V$를 $\mathbb{R}^n$으로의 사상으로 본 것은 매끄럽다. 또 모든 $v \in V'$에서 $Dh^{-1}(v)$는 가역이다.

$h$의 성분 함수는 $w$와 좌표 함수의 제한이므로 (가)에 의해 $h$는 매끄럽다. $Dh(x)a = 0_{\mathbb{R}^n}$인 $a \in \mathbb{R}^n$을 잡자. 야코비 (2)와 (3)에 의해 $Dh(x)a$의 $k$번째 좌표는 $k \ge 2$이면 $\tau(a)_k$이고, $k = 1$이면 $\partial_1w(x)a_1 + \dots + \partial_nw(x)a_n$이다. $\tau(a)_2, \dots, \tau(a)_n$은 $a$의 좌표 가운데 $a_j$를 뺀 나머지를 한 번씩 늘어놓은 것이므로, $j$가 아닌 모든 $i$에서 $a_i = 0$이다. 그러면 첫째 좌표는 $\partial_jw(x)a_j = 0$이고 $\partial_jw(x) \ne 0$이므로 $a_j = 0$이다. 곧 $a = 0_{\mathbb{R}^n}$이고, [[invertible-linear-maps|가역 선형사상의 집합과 역의 연속]]의 (1)에 의해 $Dh(x)$는 가역이다. [[inverse-function-theorem|다변수 역함수 정리]]의 (1)이 $V$와 $V'$을 주고, [[k-times-differentiable-inverse-function-theorem|k번 연속미분가능한 역함수 정리]]의 (2)에 의해 이 $V$, $V'$에서 역함수는 모든 $k \ge 1$에서 $k$번 연속미분가능하다. $Dh^{-1}(v) = \bigl(Dh(h^{-1}(v))\bigr)^{-1}$이므로 가역이다.

(바) *작은 상자.* $V$가 $\mathbb{R}^n$의 열린집합이고 $x \in V$이면 $x \in \operatorname{Int} B$이고 $B \subseteq V$인 닫힌 상자 $B$가 있다. $B(x, \rho) \subseteq V$인 $\rho > 0$을 잡고, 모든 $k$에서 $|y_k - x_k| \le \rho/(2n)$인 $y$ 전체의 닫힌 상자를 $B$라 하면, 거리 (3)의 (iii)에 의해 $B$의 점과 $x$의 거리는 $\rho/2$ 이하이고, 상자 (5)에 의해 $x \in \operatorname{Int} B$이다.

**귀납의 틀.** 자연수 $n$에 대한 다음 명제를 $\mathcal{P}(n)$이라 하자.

> 모든 자연수 $p$, $\mathbb{R}^n$의 모든 열린집합 $U$, 모든 매끄러운 $f : U \to \mathbb{R}^p$와 모든 콤팩트 집합 $K \subseteq U$에 대하여, $f(C_f \cap K)$는 부피가 $0$이다.

$n$에 대한 귀납으로 모든 $\mathcal{P}(n)$을 보인다. 아래에서 $n$은 자연수이고, $n \ge 2$이면 $\mathcal{P}(n - 1)$이 성립한다고 한다. $n = 1$일 때는 아무것도 가정하지 않으며, 그때 논증이 어떻게 되는지는 그 자리에서 밝힌다. $p$, $U$, $f$, $K$를 $\mathcal{P}(n)$에서와 같이 잡는다.

$0$ 이상인 정수 $i$마다 $U$ 위의 매끄러운 실숫값 함수의 유한집합 $\mathcal{D}_i$를 $\mathcal{D}_0 = \{f_1, \dots, f_p\}$, $\mathcal{D}_{i+1} = \{\partial_jw : w \in \mathcal{D}_i,\ 1 \le j \le n\}$으로 정한다. $\mathcal{D}_i$의 원소는 $f$의 성분 함수를 $i$번 편미분한 함수들이고, (가)에 의해 매끄럽다. $C_0 = C_f$로 두고, 자연수 $i$에 대하여
$$
\begin{aligned}
C_i = \{&x \in U : \mathcal{D}_1, \dots, \mathcal{D}_i \text{의} \\
&\text{모든 원소 } w \text{에서 } w(x) = 0\}
\end{aligned}
$$
로 둔다. $i \ge 1$이면 $C_{i+1} \subseteq C_i$이다. $x \in C_1$이면 야코비 (2)에 의해 $Df(x)$는 영사상이고, $p \ge 1$이므로 전사가 아니다. 그래서 $C_1 \subseteq C_0$이다. $i \ge 1$일 때 $U - C_i$는 연속함수 $w$가 $0$이 아닌 점들의 집합 유한 개의 합집합이므로 열린집합이고, (나)의 끝에서처럼 $C_i \cap K$는 콤팩트이다. $C_0 \cap K$는 (나)에 의해 콤팩트이다.

$C_0$의 점은 $C_n$에 들거나, $C_i$에 들고 $C_{i+1}$에 들지 않는 $0 \le i < n$인 $i$가 있다. 따라서 $f(C_f \cap K)$는
$$
\begin{gathered}
f\bigl((C_i - C_{i+1}) \cap K\bigr) \quad (0 \le i < n), \\
f(C_n \cap K)
\end{gathered}
$$
의 합집합이다. 아래의 단계 1–3은 이 $n + 1$개의 집합이 모두 $\mathbb{R}^p$의 영집합임을 보인다. 그러면 영집합 (5)에 의해 $f(C_f \cap K)$는 $\mathbb{R}^p$의 영집합이고, (나)에 의해 콤팩트이므로 비교 (2)에 의해 부피가 $0$이다. 이로써 $\mathcal{P}(n)$이 증명된다.

**단계 1: $i = 0$.** $A = C_0 \cap K$, $A' = C_1 \cap K$로 두고 (라)의 가정을 확인한다. $x \in A - A'$이라 하자. $x \in K$이고 $x \notin A'$이므로 $x \notin C_1$이고, $\partial_jf_l(x) \ne 0$인 $l \in \{1, \dots, p\}$와 $j \in \{1, \dots, n\}$이 있다.

$p = 1$이면 이런 $x$는 없다. $Df(x)e_j = \partial_jf_1(x)e_1 \ne 0_{\mathbb{R}^1}$이므로 $Df(x)$의 상은 $\mathbb{R}^1$ 전체이고, $x \in C_f$와 어긋난다. 그래서 $A - A' = \emptyset$이고 (라)의 가정은 저절로 성립한다. 이제 $p \ge 2$라 하자.

(마)를 $w = f_l$에 써서 $h$, $V$, $V'$을 얻는다. $\tau' : \mathbb{R}^p \to \mathbb{R}^p$를 첫째 좌표와 $l$번째 좌표를 맞바꾸는 사상($l = 1$이면 항등함수)이라 하고
$$
\begin{gathered}
g : V' \to \mathbb{R}^p, \\
g(v) = \tau'\bigl(f(h^{-1}(v))\bigr)
\end{gathered}
$$
로 두자. $g$는 매끄럽고, 모든 $v \in V'$에서 $g(v)_1 = f_l(h^{-1}(v)) = h(h^{-1}(v))_1 = v_1$이다. (바)에 의해 $x \in \operatorname{Int} B$이고 $B \subseteq V$인 닫힌 상자 $B$를 잡는다. $B \cap A$는 콤팩트이고 $V$에 포함되므로 $L = h(B \cap A)$는 $V'$에 포함된 콤팩트 집합이고, $g(L)$도 콤팩트이다. $\mathbb{R}^p = \mathbb{R}^{1+(p-1)}$으로 보고, 모든 실수 $t$에서 단면 $g(L)_t \subseteq \mathbb{R}^{p-1}$이 부피가 $0$임을 보인다. $z \in g(L)_t$이면 $te_1 \frown z = g(v)$인 $v \in L$이 있고, 첫째 좌표를 비교하면 $v_1 = t$이다.

- *$n = 1$일 때.* $v_1 = t$인 $v \in \mathbb{R}^1$은 $te_1$ 하나이므로 $g(L)_t$의 원소는 많아야 하나이고, 부피 0 (1)의 (ii), (iii)에 의해 부피가 $0$이다.
- *$n \ge 2$일 때.* $V'_t = \{y \in \mathbb{R}^{n-1} : te_1 \frown y \in V'\}$는 $y$에서의 값이 $te_1 \frown y$인 연속함수(이어 붙이기 (4)의 (viii))에 의한 열린집합의 역상이므로 열린집합이다. $y \in V'_t$에서 $g(te_1 \frown y)$의 첫째 좌표는 $t$이므로 $g(te_1 \frown y) = te_1 \frown g^t(y)$인 $g^t(y) \in \mathbb{R}^{p-1}$이 하나 정해진다. $g^t : V'_t \to \mathbb{R}^{p-1}$의 성분 함수는 $g$의 성분 함수와 아핀 사상의 합성이므로 $g^t$는 매끄럽다($V'_t = \emptyset$이어도 된다). 단면 (1)의 (i)에 의해 $L_t$는 콤팩트이고, $L \subseteq V'$이므로 $L_t \subseteq V'_t$이다.

  $L_t \subseteq C_{g^t}$임을 보인다. $y \in L_t$이고 $v = te_1 \frown y$라 하자. $v = h(u)$인 $u \in B \cap A$가 있고 $u \in C_f$이다. $Dg^t(y)$가 전사라 하고 $c \in \mathbb{R}^{p-1}$과 실수 $s$를 아무렇게나 잡는다. $g(v')_1 = v'_1$이 모든 $v' \in V'$에서 성립하므로 야코비 (2)와 (3)에 의해 $\mathbb{R}^n$의 원소 $se_1$에 대하여 $Dg(v)(se_1)$의 첫째 좌표는 $s$이고, $Dg(v)(se_1) = se_1 \frown b$(오른쪽의 $se_1$은 $\mathbb{R}^1$의 원소이다)인 $b \in \mathbb{R}^{p-1}$이 있다. $y'$에서의 값이 $te_1 \frown y'$인 사상의 전미분은 $a$를 $0e_1 \frown a$로 보내는 선형사상이므로([[total-derivative|전미분]]의 (3)), $g(te_1 \frown y') = te_1 \frown g^t(y')$의 양변을 $y$에서 미분하면 [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 모든 $a \in \mathbb{R}^{n-1}$에서 $Dg(v)(0e_1 \frown a) = 0e_1 \frown Dg^t(y)a$이다. $Dg^t(y)a = c - b$인 $a$를 잡으면
  $$
  \begin{aligned}
  &Dg(v)\bigl(se_1 + (0e_1 \frown a)\bigr) \\
  &\quad = se_1 \frown c
  \end{aligned}
  $$
  이다. 그래서 $Dg(v)$는 전사이다. 연쇄법칙에 의해 $Dg(v) = \tau' \circ Df(u) \circ Dh^{-1}(v)$이고 $\tau'$은 전단사이므로 $Df(u)$가 전사가 되어 $u \in C_f$와 어긋난다. 따라서 $y \in C_{g^t}$이다.

  $\mathcal{P}(n - 1)$을 $p - 1$, $V'_t$, $g^t$, $L_t$에 쓰면 $g^t(L_t) = g^t(C_{g^t} \cap L_t)$는 부피가 $0$이다. $z \in g(L)_t$이면 앞의 $v$는 $v = te_1 \frown y$, $y \in L_t$ 꼴이고 $z = g^t(y)$이므로 $g(L)_t \subseteq g^t(L_t)$이다. 그래서 $g(L)_t$는 부피가 $0$이다.

단면 (2)를 $q = p - 1$로 쓰면 $g(L)$은 부피가 $0$이다. $\tau' \circ \tau'$은 항등함수이므로 $f(B \cap A) = \tau'(g(L))$이고, $l \ne 1$이면 [[iterated-integrals-on-a-box|상자 위의 반복 적분]]의 (3)의 (v)에 의해, $l = 1$이면 $\tau'$이 항등함수이므로 $f(B \cap A)$는 부피가 $0$이다. (라)에 의해 $f\bigl((C_0 - C_1) \cap K\bigr)$는 $\mathbb{R}^p$의 영집합이다.

**단계 2: $1 \le i < n$.** 이런 $i$가 있으면 $n \ge 2$이다. $A = C_i \cap K$, $A' = C_{i+1} \cap K$로 둔다. $x \in A - A'$이라 하자. $x \in C_i$이고 $x \notin C_{i+1}$이므로 $x$에서 $0$이 아닌 $\mathcal{D}_{i+1}$의 원소가 있고, 그것은 $w \in \mathcal{D}_i$와 $j$에 대한 $\partial_jw$이다. $i \ge 1$이므로 $w$는 $C_i$의 모든 점에서 $0$이다. (마)를 이 $w$와 $j$에 써서 $h$, $V$, $V'$을 얻고, (바)에 의해 $x \in \operatorname{Int} B$이고 $B \subseteq V$인 닫힌 상자 $B$를 잡는다. $L = h(B \cap A)$는 $V'$에 포함된 콤팩트 집합이고, $B \cap A$의 점 $u$에서 $h(u)_1 = w(u) = 0$이므로 $L$의 모든 점의 첫째 좌표는 $0$이다.

$V'_0 = \{y \in \mathbb{R}^{n-1} : 0e_1 \frown y \in V'\}$은 단계 1에서처럼 열린집합이고, 사상
$$
\begin{gathered}
\bar{g} : V'_0 \to \mathbb{R}^p, \\
\bar{g}(y) = f\bigl(h^{-1}(0e_1 \frown y)\bigr)
\end{gathered}
$$
는 매끄럽다. $L_0$은 $V'_0$에 포함된 콤팩트 집합이다(단면 (1)의 (i)). $y \in L_0$이면 $0e_1 \frown y = h(u)$인 $u \in B \cap A$가 있고, $u \in C_i \subseteq C_1$이므로 $Df(u)$는 영사상이다. 연쇄법칙에 의해 $D\bar{g}(y)$도 영사상이고, $p \ge 1$이므로 $y \in C_{\bar{g}}$이다. $\mathcal{P}(n - 1)$을 $p$, $V'_0$, $\bar{g}$, $L_0$에 쓰면 $\bar{g}(L_0)$은 부피가 $0$이다. $u \in B \cap A$이면 $h(u) = 0e_1 \frown y$인 $y \in L_0$이 있고 $f(u) = \bar{g}(y)$이므로 $f(B \cap A) \subseteq \bar{g}(L_0)$이고, $f(B \cap A)$는 부피가 $0$이다. (라)에 의해 $f\bigl((C_i - C_{i+1}) \cap K\bigr)$는 $\mathbb{R}^p$의 영집합이다.

**단계 3: $C_n \cap K$.** $f(C_n \cap K)$가 부피가 $0$임을 보인다. 그러면 비교 (1)에 의해 $\mathbb{R}^p$의 영집합이다. $C_n \cap K = \emptyset$이면 분명하므로 $K' = C_n \cap K \ne \emptyset$이라 하자. $K'$은 콤팩트이다.

*둘레의 콤팩트 집합.* $U = \mathbb{R}^n$이면 $\rho = 1$로 둔다. $U \ne \mathbb{R}^n$이면 $x$에서의 값이 $\operatorname{dist}(x, \mathbb{R}^n - U)$인 함수는 점과 집합 (3)에 의해 연속이고 점과 집합 (5)에 의해 $K'$ 위에서 양수이므로, 하이네–보렐 (4)에 의해 $K'$ 위에서 양수인 최솟값 $d_0$을 갖는다. 이때 $\rho = d_0/2$로 둔다.
$$
K_1 = \{x \in \mathbb{R}^n : \operatorname{dist}(x, K') \le \rho\}
$$
는 $U$에 포함된다. $x \in K_1$이면 점과 집합 (2)에 의해 $\lVert x - a \rVert < 2\rho$인 $a \in K'$이 있는데, $x \notin U$라면 점과 집합 (1)에 의해 $d_0 \le \operatorname{dist}(a, \mathbb{R}^n - U) \le \lVert x - a \rVert < d_0$이 되어 어긋나기 때문이다. $K_1$은 점과 집합 (3)에 의해 닫힌집합이고, 유계인 $K'$의 점에서 거리가 $2\rho$보다 작은 점들로 이루어지므로 유계이다. 그래서 하이네–보렐 (3)에 의해 콤팩트이다. $\mathcal{D}_{n+1}$은 연속함수의 유한집합이므로 하이네–보렐 (4)에 의해, $\mathcal{D}_{n+1}$의 모든 원소 $w$와 $K_1$의 모든 점 $y$에서 $|w(y)| \le M$인 실수 $M \ge 0$이 있다.

*평평함의 어림.* $x \in K'$이라 하자. $0 \le s \le n$인 정수 $s$에 대하여, $\mathcal{D}_{n+1-s}$의 모든 원소 $w$와 $\lVert a \rVert \le \rho$인 모든 $a \in \mathbb{R}^n$에서
$$
|w(x + a)| \le n^sM\lVert a \rVert^s
$$
임을 $s$에 대한 귀납으로 보인다. $\lVert a \rVert \le \rho$이면 점과 집합 (1)에 의해 $x + a \in K_1 \subseteq U$이므로 $s = 0$일 때는 $M$의 성질이다. $s < n$이고 $s$에서 성립한다고 하고, $w \in \mathcal{D}_{n-s}$라 하자. $1 \le n - s \le n$이고 $x \in C_n$이므로 $w(x) = 0$이다. $0 \le \theta \le 1$이면 $\lVert \theta a \rVert \le \rho$이므로 $x$와 $x + a$를 잇는 선분은 $U$에 든다. [[mean-value-inequality|볼록집합 위의 평균값 부등식]]의 (3)과 야코비 (4)에 의해 $0 < \theta < 1$인 $\theta$가 있어
$$
\begin{aligned}
&w(x + a) - w(x) \\
&\quad = \partial_1w(x + \theta a)a_1 + \cdots \\
&\qquad + \partial_nw(x + \theta a)a_n
\end{aligned}
$$
이다. $\partial_kw \in \mathcal{D}_{n+1-s}$이므로 귀납 가정에 의해 $|\partial_kw(x + \theta a)| \le n^sM\lVert \theta a \rVert^s \le n^sM\lVert a \rVert^s$이고, 거리 (3)의 (i)에 의해 $|a_k| \le \lVert a \rVert$이다. 항이 $n$개이므로 $|w(x + a)| \le n^{s+1}M\lVert a \rVert^{s+1}$이다.

$s = n$일 때의 어림은 $\mathcal{D}_1$의 원소, 곧 $\partial_kf_l$에 대한 것이다. $w = f_l$에 같은 평균값 등식을 쓰면, $c = n^{n+1}M$으로 둘 때 $\lVert a \rVert \le \rho$인 모든 $a$와 모든 $l \in \{1, \dots, p\}$에서
$$
|f_l(x + a) - f_l(x)| \le c\lVert a \rVert^{n+1}
$$
이다. $c$와 $\rho$는 $x \in K'$에 따라 달라지지 않는다.

*상자 세기.* 하이네–보렐 (2)에 의해, 모든 자리의 값이 $-r$인 점과 $r$인 점이 정하는 닫힌 상자 $R$가 $K'$을 포함하는 양수 $r$이 있다. $m$은 $2r\sqrt{n}/m \le \rho$인 자연수라 하고 $\mathbf{P}$를 $R$의 $m$등분 균등 분할이라 하자. 분할 (1)의 (iv)와 (7)에 의해 작은 상자는 $m^n$개이고 모든 변의 길이가 $2r/m$이다. $\lambda_m = c(2r\sqrt{n}/m)^{n+1}$로 두자. $K'$과 만나는 작은 상자 $R_\alpha$마다 점 $x_\alpha \in R_\alpha \cap K'$을 하나 잡는다(유한 개이다). $y \in R_\alpha \cap K'$이면 상자 (4)에 의해 $\lVert y - x_\alpha \rVert \le 2r\sqrt{n}/m \le \rho$이므로, 모든 $l$에서 $|f_l(y) - f_l(x_\alpha)| \le \lambda_m$이다. 그래서 $f(R_\alpha \cap K')$은 모든 변의 길이가 $2\lambda_m$이고 부피가 $(2\lambda_m)^p$인 $\mathbb{R}^p$의 닫힌 상자에 포함된다. 분할 (3)에 의해 $K'$의 모든 점은 어떤 작은 상자에 들므로, 이 상자들은 $f(K')$의 유한 상자 덮개이다. 그 부피의 합은 많아야
$$
\begin{aligned}
m^n(2\lambda_m)^p &= (2c)^p(2r\sqrt{n})^{(n+1)p} \\
&\quad \cdot \frac{m^n}{m^{(n+1)p}} \\
&\le \frac{(2c)^p(2r\sqrt{n})^{(n+1)p}}{m}
\end{aligned}
$$
이다. 마지막 부등식은 $(n + 1)p \ge n + 1$이고 $m \ge 1$인 데서 온다. 오른쪽의 분자는 $m$과 관계없으므로 $m$을 크게 잡으면 이 값은 주어진 양수보다 작아진다. 따라서 $f(K')$은 부피가 $0$이다.

단계 1–3으로 모든 자연수 $n$에서 $\mathcal{P}(n)$이 성립한다.

**1의 증명.** (나)와 $\mathcal{P}(n)$이다.

**2의 증명.** 자연수 $j$마다, $U \ne \mathbb{R}^n$이면
$$
\begin{aligned}
K_j = \{&x \in \mathbb{R}^n : \lVert x \rVert \le j, \\
&\operatorname{dist}(x, \mathbb{R}^n - U) \ge 1/j\}
\end{aligned}
$$
로, $U = \mathbb{R}^n$이면 $K_j = \{x \in \mathbb{R}^n : \lVert x \rVert \le j\}$로 둔다(단계 3의 $K_1$과 관계없다). 점과 집합 (3)과 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $K_j$는 닫힌집합이고 유계이므로 하이네–보렐 (3)에 의해 콤팩트이며, 점과 집합 (1)에 의해 $K_j \subseteq U$이다. $\mathbb{R}^n - U$는 닫힌집합이므로 $x \in U$이면 점과 집합 (5)와 [[archimedean-property|아르키메데스 성질]]의 (1), (3)에 의해 $x \in K_j$인 $j$가 있다. 그래서 $f(C_f) = \bigcup_{j=1}^{\infty} f(C_f \cap K_j)$이고, (1)에 의해 각 $f(C_f \cap K_j)$는 부피가 $0$이다. (다)에 의해 $f(C_f)$는 $\mathbb{R}^p$의 영집합이다.

**3의 증명.** (2)와 비교 (3)의 (ii)에 의해 $\operatorname{Int} f(C_f) = \emptyset$이다. [[interior-and-closure]]의 (6)에 의해 $\mathbb{R}^p - f(C_f)$의 폐포는 $\mathbb{R}^p - \operatorname{Int} f(C_f) = \mathbb{R}^p$이므로 $\mathbb{R}^p - f(C_f)$는 조밀하다. $K \subseteq U$가 콤팩트이면 (1)과 부피 0 (5)에 의해 $\operatorname{Int} f(C_f \cap K) = \emptyset$이므로 같은 까닭으로 $\mathbb{R}^p - f(C_f \cap K)$는 조밀하다. $f(C_f \cap K)$는 콤팩트이므로 하이네–보렐 (3)에 의해 닫힌집합이고, 그 여집합은 열린집합이다.

**4의 증명.** $n < p$이면 모든 $x \in U$에서 [[rank-and-nullity|계수와 퇴화차수]]의 (2)와 [[dimension|유한차원과 차원]]의 (4)에 의해 $\operatorname{rank} Df(x) \le n < p$이므로 $x \in C_f$이다. 곧 $C_f = U$이다. 나머지는 (2)와 (1)이다.
:::

## 예시와 반례

:::example[뾰족한 곡선으로 가는 임계점의 포물선]
$x$에서의 값이 $(x_1,\ x_2^3 - 3x_1x_2)$인 $f : \mathbb{R}^2 \to \mathbb{R}^2$를 봅시다. 성분이 좌표 함수의 합과 곱이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $f$는 매끄럽습니다. [[jacobian-matrix|야코비 행렬]]의 (3)에 의해
$$
\begin{aligned}
&Df(x)v = \bigl(v_1, \\
&\quad -3x_2v_1 + 3(x_2^2 - x_1)v_2\bigr)
\end{aligned}
$$
입니다. $x_1 \ne x_2^2$이면 $v_1$과 $v_2$를 차례로 골라 모든 값을 얻고, $x_1 = x_2^2$이면 상이 $(1, -3x_2)$의 실수배뿐입니다. 그래서 $C_f = \{(s^2, s) : s \in \mathbb{R}\}$은 포물선입니다. $f(s^2, s) = (s^2, -2s^3)$이므로
$$
f(C_f) = \{(s^2, -2s^3) : s \in \mathbb{R}\}
$$
이고, 이것은 $(0, 0)$에서 뾰족하게 꺾이는 곡선입니다. (2)는 이 곡선이 $\mathbb{R}^2$의 영집합이라고 말합니다. $f(C_f)$는 유계가 아니어서 부피가 $0$인 집합은 아니지만, $C_f$를 콤팩트 집합으로 자른 조각의 상은 (1)에 의해 부피가 $0$입니다.
:::

:::counterexample[f(C_f) 가 유리수를 모두 원소로 갖는 사상]
(1)에서 콤팩트 집합 $K$로 자르지 않으면 $f(C_f)$는 부피가 $0$이 아닐 수 있고, (3)에서 $\mathbb{R}^p - f(C_f)$는 열린집합이 아닐 수 있습니다. $U = \{x \in \mathbb{R}^1 : 0 < x_1,\ x_1\text{은 정수가 아니다}\}$로 두고, [[rationals-are-countable|유리수 전체에 관한 정리]]의 (4)의 전사 $q : \mathbb{N} \to \mathbb{Q}$를 써서, 자연수 $j$와 $j - 1 < x_1 < j$인 $x$에서 $f(x) = q(j)e_1$로 정합시다. $U$는 열린집합이고, $f : U \to \mathbb{R}^1$은 $U$의 모든 점의 둘레에서 상수입니다. 그래서 $f$는 연속이고 $\partial_1f$는 모든 점에서 $0_{\mathbb{R}^1}$이며, 상수 사상은 매끄러우므로 $f$도 매끄럽습니다.

모든 $x \in U$에서 $Df(x)$가 영사상이므로 $C_f = U$이고 $f(C_f) = \{te_1 : t \in \mathbb{Q}\}$입니다. 이 집합은 (2)가 말하듯 $\mathbb{R}^1$의 영집합이지만, 유계가 아니므로 [[set-of-content-zero|부피가 0 인 집합]]의 (3)의 (i)에 의해 부피가 $0$이 아닙니다. 또 유리수가 $\mathbb{R}$에서 조밀하므로 여집합 $\mathbb{R}^1 - f(C_f)$는 어떤 열린 공도 포함하지 않습니다. 여집합은 조밀하지만 열린집합이 아닙니다.
:::

## 역사와 맥락

미분가능성을 얼마나 가정해야 하는지도 알려져 있습니다. Benedetti 는 다양체 사이의 $r$번 연속미분가능한 사상에 대해, 정의역의 차원 $m$과 공역의 차원 $n$이 $r > \max\{0, m - n\}$을 만족하면 같은 결론이 성립한다는 모스–사드 정리를 증명 없이 적고(Theorem 5.29, p.116), 이 조건을 더 줄일 수 없다고 말합니다. 그 까닭으로 드는 것은 휘트니가 만든 연속미분가능한 함수 $\mathbb{R}^2 \to \mathbb{R}$입니다. 이 함수의 임계점의 집합은 열린구간과 위상동형인 부분집합을 포함하는데, 함수가 그 위에서 상수가 아닙니다. 이 사이트는 이 두 사실을 증명하지 않으며, 위의 증명은 $f$가 매끄럽다는 가정을 씁니다.

## 확인 질문

:::check[f(C_f) 가 ℝᵖ 의 영집합이면 C_f 도 ℝⁿ 의 영집합인가?]
그렇지 않습니다. $f : \mathbb{R}^n \to \mathbb{R}^p$가 상수 사상이면 모든 점에서 $Df(x)$가 영사상이므로 $C_f = \mathbb{R}^n$이고, 이것은 [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (3)의 (iii)에 의해 $\mathbb{R}^n$의 영집합이 아닙니다. $f(C_f)$는 점 하나입니다. 사드 정리는 공역 쪽의 집합에 대한 정리입니다.
:::

:::check[매끄러운 사상 f : ℝ¹ → ℝ² 의 상이 ℝ² 의 비퇴화 닫힌 상자를 포함할 수 있는가?]
포함할 수 없습니다. $1 < 2$이므로 (4)에 의해 $f(\mathbb{R}^1)$은 $\mathbb{R}^2$의 영집합입니다. [[null-sets-and-content-zero|영집합과 부피가 0 인 집합]]의 (3)의 (ii)에 의해 $\mathbb{R}^2$의 영집합은 비퇴화 닫힌 상자를 포함하지 않습니다.
:::

:::check[p = 1 이면 증명의 단계 1 은 왜 필요 없는가?]
$p = 1$이면 $Df(x)$가 전사가 아니라는 것은 $Df(x)$가 영사상이라는 것과 같습니다. $\mathbb{R}^1$로 가는 선형사상의 값 가운데 $0_{\mathbb{R}^1}$이 아닌 것이 하나라도 있으면 그 실수배로 모든 값을 얻기 때문입니다. 그래서 $C_f = C_1$이고, $C_f$에 들면서 $C_1$에 들지 않는 점이 없습니다.
:::
