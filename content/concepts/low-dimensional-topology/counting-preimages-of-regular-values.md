---
title: 역상의 개수는 국소 상수이다
title_en: "The Number of Preimages Is Locally Constant"
aliases: ["겹겹이 놓인 역상", "stack of records"]
kind: theorem
field: low-dimensional-topology
msc: ["57R35", "57R19"]
level: undergrad
summary: "콤팩트인 다양체에서 차원이 같은 다양체로 가는 매끄러운 사상의 정칙값은 역상이 유한하고, 그 근방 V 의 역상은 V 와 미분동형인 열린집합 유한 개로 나뉜다. 그래서 역상의 개수는 정칙값의 집합에서 국소 상수이다. 정의역에 경계가 있으면 경계의 상을 뺀다."
requires: [manifold-with-boundary, smooth-manifold-in-rn, smooth-map-on-a-subset, preimage-in-a-manifold-with-boundary, compact-space, path-connected-space, locally-constant-function, preimage-of-a-regular-value, closed-subset-of-compact, derivative-of-a-map-between-manifolds, continuous-image-of-compact, compact-subset-of-hausdorff-is-closed]
proof: full
sources:
  - ref: benedetti-differential-topology
    loc: "p. 115; Lemma 2.7, p. 44; Proposition 5.14, p. 107–108; 12.5 Degree, p. 218–219"
    checked: original
    note: "출처 p. 115 에는 정칙값의 정의와 콤팩트일 때 임계값의 집합이 콤팩트라는 것이, Lemma 2.7 에는 역상의 차원이 있다. 이 항목의 (2)와 (3)은 역함수 정리와 콤팩트성으로 쓴 것이고, 정의역에 경계가 있는 경우를 함께 다룬다. 콤팩트 다양체 사이의 사상의 정칙값의 역상이 유한집합이라는 말은 차수의 정의(12.5절, p. 218)에 있다. 콤팩트 다양체에서 연결인 다양체로 가는 전사이고 미분이 점마다 전사인 사상이 다발이라는 Proposition 5.14 는, 차원이 같으면 역상의 개수가 일정하다는 확인 질문의 결론을 준다. 예시 '원을 k번 감는 사상'은 p. 219 에서 차수가 r 인 사상 z ↦ zʳ 로 나온다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-30
---

:::statement
경계가 있는 다양체와 $\operatorname{bdry} M$은 [[manifold-with-boundary|경계가 있는 다양체]]의 것이고, 다양체는 [[smooth-manifold-in-rn|ℝᴺ 안의 매끄러운 다양체]], 매끄러운 미분동형은 [[smooth-map-on-a-subset|부분집합 위의 매끄러운 사상]], 정칙값은 [[preimage-in-a-manifold-with-boundary|경계가 있을 때 정칙값의 역상]]의 것이다. $N$, $N'$은 자연수, $m$은 $0$ 이상인 정수이고, $M \subseteq \mathbb{R}^N$은 경계가 있는 $m$차원 다양체로서 [[compact-space|콤팩트]]이며, $P \subseteq \mathbb{R}^{N'}$은 $m$차원 다양체이고 $f : M \to P$는 매끄럽다. $M$이 다양체이면 $\operatorname{bdry} M = \emptyset$이므로 아래에서 $f(\operatorname{bdry} M)$에 관한 조건은 저절로 성립한다.

$R = \{y \in P : y \text{는 } f \text{의 정칙값이고 } y \notin f(\operatorname{bdry} M)\}$이라 하자. 유한집합 $A$의 원소의 개수를 $\#A$로 쓴다. 다음이 성립한다.

1. (유한하다) $y \in R$이면 $f^{-1}(y)$는 $M - \operatorname{bdry} M$에 포함된 유한집합이다.
2. (겹겹이 놓인 역상) $y \in R$이고 $x_1, \dots, x_q$가 $f^{-1}(y)$의 원소를 한 번씩 늘어놓은 것이라 하자($q = 0$일 수 있다). $V_0$이 $y$를 품고 $P$에서 열린집합이고, $i = 1, \dots, q$에서 $O_i$가 $x_i$를 품고 $M$에서 열린집합이라 하자. 그러면 $y$를 품고 $P$에서 열려 있으며 [[path-connected-space|경로연결]]인 $V \subseteq V_0$과, 서로 만나지 않고 $M$에서 열린집합인 $U_1, \dots, U_q$가 있어 다음을 만족한다.
   - (i) $i = 1, \dots, q$에서 $x_i \in U_i \subseteq O_i - \operatorname{bdry} M$이고, $x$에서의 값이 $f(x)$인 함수 $U_i \to V$는 매끄러운 미분동형이다.
   - (ii) $f^{-1}(V) = \{x \in M : f(x) \in V\} = U_1 \cup \cdots \cup U_q$이다. $q = 0$이면 $f^{-1}(V) = \emptyset$이다.
   - (iii) $V \subseteq R$이고, 모든 $z \in V$에서 $\#f^{-1}(z) = q$이다.
3. (개수는 국소 상수이다) $R$는 $P$에서 열린집합이고, $y$에서의 값이 $\#f^{-1}(y)$인 함수 $R \to \mathbb{R}$는 [[locally-constant-function|국소 상수 함수]]이다. 따라서 $y$와 $z$가 $R$의 같은 연결 부분집합에 들면 $\#f^{-1}(y) = \#f^{-1}(z)$이다.
:::

:::english
Let $M \subseteq \mathbb{R}^N$ be a compact $m$-dimensional manifold with boundary, let $P \subseteq \mathbb{R}^{N'}$ be an $m$-dimensional manifold and let $f : M \to P$ be smooth. If $M$ is a manifold, $\operatorname{bdry} M = \emptyset$ and the conditions on $f(\operatorname{bdry} M)$ hold automatically. Let $R$ be the set of regular values $y \in P$ of $f$ with $y \notin f(\operatorname{bdry} M)$, and write $\#A$ for the number of elements of a finite set $A$.

1. (Finiteness) For $y \in R$, $f^{-1}(y)$ is a finite subset of $M - \operatorname{bdry} M$.
2. (Stacked preimages) Let $y \in R$ and let $x_1, \dots, x_q$ list the elements of $f^{-1}(y)$ once each, where $q = 0$ is allowed. Let $V_0 \ni y$ be open in $P$ and let $O_i \ni x_i$ be open in $M$ for $i = 1, \dots, q$. There are a path-connected $V \subseteq V_0$ that is open in $P$ and contains $y$, and pairwise disjoint $U_1, \dots, U_q$, open in $M$, such that (i) $x_i \in U_i \subseteq O_i - \operatorname{bdry} M$ and $f$ restricts to a smooth diffeomorphism $U_i \to V$ for each $i$; (ii) $f^{-1}(V) = U_1 \cup \cdots \cup U_q$, which is empty if $q = 0$; (iii) $V \subseteq R$ and $\#f^{-1}(z) = q$ for all $z \in V$.
3. (The number is locally constant) $R$ is open in $P$ and the function $R \to \mathbb{R}$ with value $\#f^{-1}(y)$ at $y$ is locally constant. Hence $\#f^{-1}(y) = \#f^{-1}(z)$ if $y$ and $z$ lie in the same connected subset of $R$.
:::

## 직관

$M$과 $P$의 차원이 같으면 정칙값 $y$의 역상은 점 몇 개입니다. $y$를 조금 움직이면 역상의 점도 하나씩 따라 움직입니다. 역함수 정리가 점마다 이것을 줍니다. 문제는 멀리서 새 점이 갑자기 나타날 수 있는가인데, $M$이 콤팩트이면 그럴 수 없습니다. 이미 찾은 점들의 근방을 뺀 나머지는 콤팩트이고 그 상은 $y$에서 떨어져 있기 때문입니다.

$y$의 역상이 경계에 닿으면 사정이 다릅니다. $y$를 움직일 때 역상의 점이 경계를 넘어 사라질 수 있습니다. 그래서 $f(\operatorname{bdry} M)$을 뺍니다.

## 증명

:::idea
역상의 점마다 역함수 정리로 근방을 잡고, $y$의 근방 $V$를 그 상들의 교집합 안에서, 그리고 나머지 콤팩트 집합의 상을 피해서 잡는다.
:::

:::hint
$K$가 $x_1, \dots, x_q$의 열린 근방들을 $M$에서 뺀 것이면 $f(K)$는 어떤 집합인가? $y$는 $f(K)$에 드는가?
:::

:::proof
$M_0 = M - \operatorname{bdry} M$으로 쓴다. 경계가 있는 다양체의 (2)의 (i)에 의해 $M_0$은 $M$에서 열린 $m$차원 다양체이다.

**(1).** $y \notin f(\operatorname{bdry} M)$이므로 $f^{-1}(y) \subseteq M_0$이다. $y$는 $f|_{M_0}$의 정칙값이므로 [[preimage-of-a-regular-value|정칙값의 역상]]의 (2)에 의해 $f^{-1}(y)$는 $0$차원 다양체이다. $f^{-1}(y)$는 콤팩트 공간 $M$의 닫힌 부분집합이므로 콤팩트이고([[closed-subset-of-compact|콤팩트 공간의 닫힌 부분집합]]의 (1)), ℝᴺ 안의 매끄러운 다양체의 (1)의 (ii)에 의해 유한하다.

**(2).** 각 $i$에서 $d_{x_i}f$는 차원이 같은 두 공간 사이의 전사인 선형사상이므로 동형사상이다. $x_1, \dots, x_q$를 중심으로 하고 서로 만나지 않는 열린 공을 잡는다. [[derivative-of-a-map-between-manifolds|다양체 사이의 사상의 미분]]의 (5)에 의해 $x_i$를 품고 $M_0 \cap O_i$와 $i$번째 공에 포함되며 $M_0$에서 열린 $U_i'$이 있어, $f(U_i')$은 $P$에서 열려 있고 $f : U_i' \to f(U_i')$은 매끄러운 미분동형이다. $M_0$이 $M$에서 열려 있으므로 $U_i'$도 그렇다.

$K = M - (U_1' \cup \cdots \cup U_q')$은 $M$에서 닫혀 있으므로 콤팩트이고, $f(K)$는 콤팩트이므로 $P$에서 닫혀 있다([[continuous-image-of-compact|콤팩트 공간의 연속 상과 위상동형 판정]]의 (1), [[compact-subset-of-hausdorff-is-closed|하우스도르프 공간의 콤팩트 부분집합]]의 (2)). $f^{-1}(y) \cap K = \emptyset$이므로 $y \notin f(K)$이다. 또 $\operatorname{bdry} M \subseteq K$이다. $V_0$과 $f(U_1'), \dots, f(U_q')$의 교집합에서 $f(K)$를 뺀 집합은 $y$를 품고 $P$에서 열려 있다. ℝᴺ 안의 매끄러운 다양체의 (5)에 의해 이 집합에 포함되고 $y$를 품으며 $P$에서 열려 있는 경로연결 집합 $V$가 있다. $U_i = \{x \in U_i' : f(x) \in V\}$로 두자.

(i) $V \subseteq f(U_i')$이므로 $f : U_i \to V$는 매끄러운 미분동형 $f : U_i' \to f(U_i')$을 제한한 전단사이고, 매끄러운 미분동형이다. $U_i$는 $M$에서 열려 있고 $x_i$를 품는다. $U_i'$들이 서로 만나지 않으므로 $U_i$들도 그렇다.

(ii) $f(x) \in V$이면 $f(x) \notin f(K)$이므로 $x \notin K$이고, $x$는 어떤 $U_i'$에 들어 $x \in U_i$이다. 거꾸로는 분명하다.

(iii) $z \in V$이면 $f^{-1}(z)$는 $U_1, \dots, U_q$ 각각에서 정확히 한 점씩을 갖고 다른 점은 갖지 않는다. 이 점들에서 $f$의 미분은 동형사상이므로 $z$는 정칙값이고, $\operatorname{bdry} M \subseteq K$이므로 $z \notin f(\operatorname{bdry} M)$이다.

**(3).** $y \in R$마다 (2)의 $V$가 $R$에 포함되고 그 위에서 개수가 일정하므로 $R$는 $P$에서 열려 있고 개수는 국소 상수이다. $R$의 연결 부분집합으로 제한한 함수도 국소 상수이므로 국소 상수 함수의 (3)에 의해 상수이다.
:::

## 예시와 반례

:::example[원을 $k$번 감는 사상]
$k$가 자연수이고 $f : \mathbb{S}^1 \to \mathbb{S}^1$이 $(\cos t, \sin t)$를 $(\cos kt, \sin kt)$로 보낸다고 합시다. 이것은 복소수의 $k$제곱을 좌표로 쓴 것이므로 잘 정해지고 매끄럽습니다. $(\cos t, \sin t)$에서 속도 $(-\sin t, \cos t)$는 $k(-\sin kt, \cos kt)$로 가므로 모든 점이 정칙점이고, 모든 $y$에서 $\#f^{-1}(y) = k$입니다.
:::

:::example[원의 그림자]
$f : \mathbb{S}^1 \to \mathbb{R}^1$을 $f(x) = x_1e_1$로 정하면 임계점은 $\pm e_1$이고 임계값도 $\pm e_1$입니다. $R$는 $\{te_1 : t < -1\}$, $\{te_1 : -1 < t < 1\}$, $\{te_1 : t > 1\}$의 합집합이고 그 위에서 역상의 개수는 차례로 $0$, $2$, $0$입니다. 임계값을 지날 때 개수가 바뀝니다.
:::

:::counterexample[콤팩트가 아니면]
$M = \{te_1 : 0 < t < 1\}$에서 $\mathbb{R}^1$로 가는 포함사상의 모든 값은 정칙값이지만, $0_{\mathbb{R}^1}$의 역상은 비어 있고 $0_{\mathbb{R}^1}$에 가까운 $te_1$, $t > 0$의 역상은 한 점입니다. $\mathbb{R}^1$은 연결인데 개수가 일정하지 않습니다. $M$ 대신 닫힌구간 $\{te_1 : 0 \le t \le 1\}$을 쓰면 콤팩트이지만 $0_{\mathbb{R}^1}$이 $f(\operatorname{bdry} M)$에 듭니다.
:::

## 확인 질문

:::check[$P$가 연결이고 $f$의 임계점이 없으며 $M$이 콤팩트인 다양체이면 $\#f^{-1}(y)$는 어떤가?]
$\operatorname{bdry} M = \emptyset$이고 모든 $y$가 정칙값이므로 $R = P$입니다. $P$가 연결이므로 개수는 $y$에 관계없이 같습니다. $M$이 공집합이 아니면 이 개수는 $1$ 이상이므로 $f$는 전사입니다.
:::

:::check[$R$가 연결이 아닐 때 두 정칙값의 역상의 개수를 견줄 수 있는가?]
이 정리만으로는 같은 연결 성분에 든 정칙값끼리만 견줄 수 있습니다. 원의 그림자의 예에서는 성분이 다르면 개수가 $0$과 $2$로 다릅니다.
:::
