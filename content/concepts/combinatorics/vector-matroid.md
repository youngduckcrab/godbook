---
title: 선형 매트로이드
title_en: Vector Matroid
aliases: [선형 매트로이드, 벡터 매트로이드, 표현 가능한 매트로이드, 체 위에서 표현 가능한 매트로이드, vector matroid, linear matroid, representable matroid, matroid of a vector configuration]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 유한집합 E 의 원소마다 유한차원 벡터공간의 벡터를 하나씩 정하면, 벡터들이 일차독립인 부분집합 전체가 E 위의 매트로이드를 이룬다. 그 랭크는 생성하는 부분공간의 차원이다. 이렇게 얻는 매트로이드를 체 위에서 표현 가능하다고 하고, 랭크 2 인 균등 매트로이드가 언제 표현 가능한지를 정한다.
requires: [set, subset, set-operations, function, function-composition, injective-surjective-bijective, inverse-function, recursion-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, mathematical-induction, field, finite-integral-domain-is-a-field, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, sum-over-a-finite-set-in-an-abelian-group, matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.1 The main motivating example, p.110; 7.3 Examples 의 1a (Vector configurations), p.113; 7.5 Obstructions to representability, p.118"
    checked: original
    note: "7.1절은 0 과 되풀이되는 벡터가 없는 유한한 벡터의 집합에서 독립집합과 랭크 함수를 (2), (3)의 (i)과 같이 적고, 이렇게 얻는 매트로이드를 'linear or representable matroid' 라 부른다. 여기서는 벡터의 집합이 아니라 함수 v 로 정해 0 과 되풀이되는 벡터를 허락한다. 두 곳 모두 매트로이드가 된다는 것을 증명 없이 적는다. p.118 의 목록은 원소가 둘인 체 위에서 표현 가능한 것이 U_{2,4} 와 동형인 마이너가 없는 것과 같고, 원소가 셋인 체에서는 U_{2,5} 등이 그 구실을 한다고 증명 없이 적는다. 반례 '체를 정하지 않으면 답이 없다'와 같은 종류의 사실이다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, p.7 (벡터의 배치의 랭크), Definition 3.3 p.8 (representable), Definition 3.8 과 그 뒤의 문단, p.9; Section 4, Example 4.1, p.9–10, Example 4.2 의 랭크 식, p.10"
    checked: original
    note: "고리가 영벡터에, 평행한 원소가 평행한 벡터에 해당한다는 것이 Definition 3.8 뒤에 적혀 있고 (3)의 (iii)이 그것이다. Example 4.1 은 U_{2,4} 가 원소가 둘인 체 위에서 표현되지 않는다는 것을 영이 아닌 벡터가 셋뿐이라는 까닭과 함께 적는다. (5)는 모든 n 과 모든 체로 넓힌 것이다. 예시 '원소가 둘인 체 위의 평면'은 Example 4.1 의 이 부분과 같은 대상이다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Representation/Uniform.lean:22 (encard_le_of_unifOn_two), 31, 54 (unifOn_rep)"
    checked: original
    note: "22번 줄은 랭크 2 인 균등 매트로이드가 체 위에서 표현되면 원소의 개수가 체의 원소의 개수에 1 을 더한 수 이하라는 것으로 (5)의 한쪽이다. 54번 줄은 바탕 집합을 체에 원소 하나를 더한 집합에 단사로 넣어 균등 매트로이드의 표현을 만든다. (5)의 증명에서 방향 (1, t) 와 (0, 1) 을 쓰는 것과 같은 생각이다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.3 (Linear or realizable matroids)"
    checked: original
    note: "벡터공간의 유한한 벡터의 집합에서 일차독립인 부분집합을 독립집합으로 하는 매트로이드를 든다. 같은 매트로이드를 부분공간으로 정하는 방법도 적는다. 매트로이드가 된다는 것의 증명은 없다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립과 종속, 균등 매트로이드 $U_{k,n}$, 매트로이드의 동형은 [[matroid]]의 것이고, 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 고리와 평행은 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 것이다. $K$는 [[field|체]]이고 $V$는 $K$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이며, 부분공간, 열의 생성 $\operatorname{span}_K$, 열의 일차독립은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 차원 $\dim_K$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 유한집합 위의 합 $\sum_{e \in A}$와 나열은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 것이다. $E$는 [[finite-set|유한집합]]이고 $v : E \to V$는 [[function|함수]]이다. $v(e)$를 $v_e$로 쓴다. 서로 다른 $e$, $f$에서 $v_e = v_f$여도 되고 $v_e = 0_V$여도 된다.

**일차독립인 부분집합.** $A \subseteq E$에 대하여, 함수 $c : A \to K$가 $\sum_{e \in A} c(e)\,v_e = 0_V$이면 언제나 모든 $e \in A$에서 $c(e) = 0$일 때 $A$가 $v$에 관하여 **일차독립**이라고 한다. 또
$$
\begin{aligned}
&\operatorname{span}_K v(A) \\
&\quad = \Bigl\{\sum_{e \in A} c(e)\,v_e : \\
&\qquad\quad c \text{는 } A \text{에서 } K \text{로의 함수}\Bigr\}
\end{aligned}
$$
로 둔다.

**선형 매트로이드.** $E$와, $v$에 관하여 일차독립인 $E$의 부분집합 전체의 모임의 쌍을 $M(v)$로 쓴다. 아래 (2)에 의해 $M(v)$는 매트로이드이다. 이것을 $v$의 **선형 매트로이드**(vector matroid)라 한다.

**표현 가능.** 매트로이드 $N$이 $K$ 위에서 **표현 가능하다**(representable)는 것은 정확히, $N$의 바탕 집합에서 $K$ 위의 어떤 유한차원 벡터공간으로의 함수 $v$로서 $N = M(v)$인 것이 있을 때이다.

다음이 성립한다. 아래에서 $A \subseteq E$이다.

1. (열로 보기) $h : \{1, \dots, n\} \to A$가 $A$의 나열이면 $\operatorname{span}_K v(A) = \operatorname{span}_K(v_{h(1)}, \dots, v_{h(n)})$이고, $A$가 $v$에 관하여 일차독립인 것은 정확히 열 $v_{h(1)}, \dots, v_{h(n)}$이 일차독립일 때이다. 따라서 $\operatorname{span}_K v(A)$는 $V$의 부분공간이고, 열이 일차독립인지는 $A$를 늘어놓는 순서에 따라 달라지지 않는다.
2. (매트로이드) $M(v)$는 $E$ 위의 매트로이드이다.
3. (랭크, 폐포, 고리, 평행) $M = M(v)$라 하자.
   - (i) $r_M(A) = \dim_K \operatorname{span}_K v(A)$이다.
   - (ii) $\operatorname{cl}_M(A) = \{e \in E : v_e \in \operatorname{span}_K v(A)\}$이다.
   - (iii) $e \in E$가 $M$의 고리인 것은 정확히 $v_e = 0_V$일 때이다. $e \ne f$이고 둘 다 고리가 아니면, $e$와 $f$가 평행한 것은 정확히 $v_f = \lambda v_e$인 $\lambda \in K$가 있을 때이다.
4. (같은 매트로이드를 주는 벡터)
   - (i) $T : V \to V'$이 $K$ 위의 유한차원 벡터공간으로의 단사인 [[linear-maps-over-a-field|선형사상]]이면 $M(T \circ v) = M(v)$이다.
   - (ii) 모든 $e \in E$에서 $\lambda_e \in K$이고 $\lambda_e \ne 0$이면, $e$에서의 값이 $\lambda_e v_e$인 함수의 선형 매트로이드는 $M(v)$이다.
   - (iii) $K$ 위에서 표현 가능한 매트로이드와 동형인 매트로이드는 $K$ 위에서 표현 가능하다.
5. (랭크 $2$인 균등 매트로이드) $n \ge 2$라 하자. $U_{2,n}$이 $K$ 위에서 표현 가능한 것은 정확히 $K$가 유한집합이 아니거나 $n \le |K| + 1$일 때이다. 특히 $U_{2,4}$는 원소가 $2$개인 체 $\mathbb{Z}_2$ 위에서 표현 가능하지 않다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, independent and dependent sets, the uniform matroids $U_{k,n}$ and isomorphisms of matroids are as in the entry on matroids; the rank $r_M$, the closure $\operatorname{cl}_M$, loops and parallel elements are as in their entries. $K$ is a field and $V$ is a finite-dimensional vector space over $K$; subspaces, the span $\operatorname{span}_K$ of a list, linear independence of a list and the dimension $\dim_K$ are as in the entries on span and independence and on dimension over a field. Sums $\sum_{e \in A}$ over a finite set and enumerations are as in the entry on sums over a finite set in an abelian group. $E$ is a finite set and $v : E \to V$ is a function. We write $v_e$ for $v(e)$. It is allowed that $v_e = v_f$ for different $e$, $f$, and that $v_e = 0_V$.

**Linearly independent subsets.** For $A \subseteq E$, we say that $A$ is **linearly independent** with respect to $v$ if, whenever a function $c : A \to K$ satisfies $\sum_{e \in A} c(e)\,v_e = 0_V$, we have $c(e) = 0$ for all $e \in A$. Also put
$$
\begin{aligned}
&\operatorname{span}_K v(A) \\
&\quad = \Bigl\{\sum_{e \in A} c(e)\,v_e : \\
&\qquad\quad c \text{ is a function from } A \text{ to } K\Bigr\}.
\end{aligned}
$$

**Vector matroid.** The pair of $E$ and the collection of all subsets of $E$ that are linearly independent with respect to $v$ is written $M(v)$. By (2) below, $M(v)$ is a matroid. It is called the **vector matroid** of $v$.

**Representable.** A matroid $N$ is **representable** over $K$ exactly when there is a function $v$ from the ground set of $N$ to some finite-dimensional vector space over $K$ with $N = M(v)$.

The following hold. Below, $A \subseteq E$.

1. (Viewing subsets as lists) If $h : \{1, \dots, n\} \to A$ is an enumeration of $A$, then $\operatorname{span}_K v(A) = \operatorname{span}_K(v_{h(1)}, \dots, v_{h(n)})$, and $A$ is linearly independent with respect to $v$ exactly when the list $v_{h(1)}, \dots, v_{h(n)}$ is linearly independent. Hence $\operatorname{span}_K v(A)$ is a subspace of $V$, and whether the list is linearly independent does not depend on the order in which $A$ is listed.
2. (Matroid) $M(v)$ is a matroid on $E$.
3. (Rank, closure, loops, parallel elements) Let $M = M(v)$.
   - (i) $r_M(A) = \dim_K \operatorname{span}_K v(A)$.
   - (ii) $\operatorname{cl}_M(A) = \{e \in E : v_e \in \operatorname{span}_K v(A)\}$.
   - (iii) $e \in E$ is a loop of $M$ exactly when $v_e = 0_V$. If $e \ne f$ and neither is a loop, then $e$ and $f$ are parallel exactly when $v_f = \lambda v_e$ for some $\lambda \in K$.
4. (Vectors giving the same matroid)
   - (i) If $T : V \to V'$ is an injective linear map to a finite-dimensional vector space over $K$, then $M(T \circ v) = M(v)$.
   - (ii) If $\lambda_e \in K$ and $\lambda_e \ne 0$ for every $e \in E$, then the vector matroid of the function whose value at $e$ is $\lambda_e v_e$ is $M(v)$.
   - (iii) A matroid isomorphic to a matroid representable over $K$ is representable over $K$.
5. (Uniform matroids of rank $2$) Let $n \ge 2$. The matroid $U_{2,n}$ is representable over $K$ exactly when $K$ is not a finite set or $n \le |K| + 1$. In particular, $U_{2,4}$ is not representable over the field $\mathbb{Z}_2$ with $2$ elements.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

매트로이드의 조건 (ㄱ), (ㄴ), (ㄷ)은 벡터의 일차독립에서 따온 것입니다. 이 항목은 그 원래의 예로 돌아가, 유한 개의 벡터에 이름표 $e \in E$를 붙이고 "어느 이름표의 모임이 일차독립인가"만 기억합니다. 벡터의 성분이나 길이는 잊고 독립과 종속의 무늬만 남기는 것입니다.

벡터의 집합이 아니라 함수 $v$로 정하는 데에는 까닭이 있습니다. 같은 벡터를 두 번 쓰면 두 이름표는 서로 다른 원소이면서 평행합니다. 벡터의 집합만 보면 이런 경우를 말할 수 없습니다.

랭크는 생성하는 부분공간의 차원이고, 폐포는 그 부분공간 안에 든 벡터의 이름표를 모두 모은 것입니다. 이 사전으로 매트로이드의 말을 선형대수의 말로 바꾸어 읽을 수 있습니다.

거꾸로 매트로이드가 먼저 주어졌을 때 그 무늬를 벡터로 실현할 수 있는지는 체에 따라 달라집니다. (5)가 가장 작은 예입니다. $U_{2,n}$을 실현하려면 어느 둘도 서로의 스칼라배가 아닌 평면의 벡터가 $n$개 있어야 하는데, 원소가 $q$개인 체 위의 평면에는 원점을 지나는 직선이 $q + 1$개뿐입니다.

## 증명

:::idea
(1)은 유한집합 위의 합의 정의를 풀어 쓴 것이다. (ㄷ)은 "일차독립인 열의 모든 항이 길이 $p$인 열의 생성에 들면 그 길이는 $p$ 이하"라는 교환 보조정리에서 나온다. (5)는 벡터마다 첫 벡터와 둘째 벡터에 관한 계수의 비를 재어 원소가 많아야 $|K| + 1$개임을 보인다.
:::

:::hint
$|I| < |J|$인데 $I$를 $J$의 원소로 늘릴 수 없다면, $J$의 벡터는 모두 어디에 들어 있게 됩니까?
:::

:::hint
(5)에서 $v_1$, $v_2$는 일차독립이고 나머지 벡터는 그 둘의 일차결합입니다. $v_i = \alpha_i v_1 + \beta_i v_2$에서 $\alpha_i^{-1}\beta_i$가 같은 두 벡터는 어떤 관계입니까?
:::

:::proof
**(1)의 증명.** $c : A \to K$에 대하여 유한집합 위의 합의 정의에 의해
$$
\sum_{e \in A} c(e)\,v_e = \sum_{k=1}^{n} c(h(k))\,v_{h(k)}
$$
이다. 길이 $n$인 스칼라의 열 $\alpha$마다 $c = \alpha \circ h^{-1}$로 두면 모든 $k$에서 $c(h(k)) = \alpha_k$이고, 거꾸로 $c$마다 $\alpha_k = c(h(k))$인 열이 있다. 따라서 두 생성은 같다. 또 $h$가 전사이므로 "모든 $e \in A$에서 $c(e) = 0$"은 "모든 $k$에서 $c(h(k)) = 0$"과 같고, 두 일차독립도 같다. $\operatorname{span}_K v(A)$는 열의 생성이므로 부분공간이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (i)).

**(2)의 증명.** 이 증명에서 "일차독립"은 $v$에 관한 것이다. (ㄱ): $\emptyset$에는 볼 $e$가 없으므로 일차독립이다. (ㄴ): $J$가 일차독립이고 $I \subseteq J$라 하자. $c : I \to K$가 $\sum_{e \in I} c(e) v_e = 0_V$이면, $J - I$에서 값을 $0$으로 두어 $c$를 $J$로 늘린 함수도 합이 같다([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (7)의 (iii)). $J$가 일차독립이므로 모든 값이 $0$이다.

(ㄷ): $I$, $J$가 일차독립이고 $|I| < |J|$라 하자. 모든 $e \in J$에서 $v_e \in \operatorname{span}_K v(I)$라고 가정하자. $I$와 $J$를 나열하면 (1)에 의해 두 열은 일차독립이고, $J$의 열의 모든 항이 $I$의 열의 생성에 속한다. [[dimension-over-a-field|체 위의 차원]]의 (2)에 의해 $|J| \le |I|$이므로 모순이다. 따라서 $v_e \notin \operatorname{span}_K v(I)$인 $e \in J$가 있다. $e' \in I$이면 $v_{e'} \in \operatorname{span}_K v(I)$이므로 $e \notin I$이다. $I$의 나열 끝에 $e$를 더하면 $I \cup \{e\}$의 나열이고([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)), 그 열은 $I$의 열에 $v_e$를 덧붙인 열이므로 일차독립이다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (4)의 (i)). (1)에 의해 $I \cup \{e\}$는 일차독립이다.

**(3)의 증명.** (i): $I \subseteq A$이고 $|I| = r_M(A)$인 독립집합 $I$를 잡는다. $e \in A - I$이면 $I \cup \{e\}$는 종속이므로, 같은 (4)의 (i)에 의해 $v_e \in \operatorname{span}_K v(I)$이다. $e \in I$일 때도 그렇다. 따라서 $\operatorname{span}_K v(A) \subseteq \operatorname{span}_K v(I)$이고(같은 항목의 (2)의 (ii)), 계수를 $0$으로 늘리면 거꾸로의 포함도 성립하므로 두 부분공간은 같다. $I$를 나열한 열은 일차독립이고 이 부분공간을 생성하므로 그 기저이고(같은 항목의 (5)), 차원은 $|I| = r_M(A)$이다.

(ii): $S = \operatorname{span}_K v(A)$, $S' = \operatorname{span}_K v(A \cup \{e\})$라 하면 $S \subseteq S'$이다. (i)에 의해 $e \in \operatorname{cl}_M(A)$인 것은 정확히 $\dim_K S = \dim_K S'$일 때이고, [[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (5)에 의해 이것은 $S = S'$과 같다. $S = S'$이면 $v_e \in S$이고, $v_e \in S$이면 $A \cup \{e\}$의 벡터가 모두 $S$에 속하므로 $S' \subseteq S$이다.

(iii): $\{e\}$가 독립인 것은 길이 $1$인 열 $v_e$가 일차독립인 것이고, 이것은 $v_e \ne 0_V$와 같다(같은 항목의 (3)의 (iii)). $e \ne f$이고 둘 다 고리가 아니면, [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (3)의 (i)에 의해 평행한 것은 $f \in \operatorname{cl}_M(\{e\})$와 같고, (ii)에 의해 $v_f \in \operatorname{span}_K v(\{e\}) = \{\lambda v_e : \lambda \in K\}$와 같다.

**(4)의 증명.** (i): $A \subseteq E$, $c : A \to K$에 대하여 $T$가 선형이므로
$$
\sum_{e \in A} c(e)\,Tv_e = T\Bigl(\sum_{e \in A} c(e)\,v_e\Bigr)
$$
이다([[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)과, 준동형에 관한 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (5)의 (i)). $T$가 단사이고 $T0_V = 0_{V'}$이므로 왼쪽이 $0_{V'}$인 것은 괄호 안의 합이 $0_V$인 것과 같다. 따라서 두 함수에 관하여 일차독립인 부분집합은 같다.

(ii): $A$가 $v$에 관하여 일차독립이고 $\sum_{e \in A} c(e)\lambda_e v_e = 0_V$이면 모든 $e \in A$에서 $c(e)\lambda_e = 0$이고, $\lambda_e$가 가역원이므로 $c(e) = 0$이다. 따라서 $A$는 새 함수에 관하여도 일차독립이다. 새 함수의 값에 $\lambda_e^{-1}$을 곱하면 $v_e$이므로 거꾸로도 같다.

(iii): $\varphi : E \to F$가 $M(v)$에서 매트로이드 $N$으로의 동형이라 하자. $B \subseteq F$이면 $\varphi$를 제한한 함수 $\varphi^{-1}(B) \to B$는 전단사이고, $c : B \to K$에 대하여 같은 항목의 (3)에 의해
$$
\sum_{f \in B} c(f)\,v_{\varphi^{-1}(f)} = \sum_{e \in \varphi^{-1}(B)} c(\varphi(e))\,v_e
$$
이다. 따라서 $B$가 $v \circ \varphi^{-1}$에 관하여 일차독립인 것은 $\varphi^{-1}(B)$가 $v$에 관하여 일차독립인 것과 같고, 이것은 $B$가 $N$에서 독립인 것과 같다. 곧 $N = M(v \circ \varphi^{-1})$이다.

**(5)의 증명.** *먼저 $K$가 유한집합이 아니거나 $n \le |K| + 1$이라 하자.* 이때 단사 $g : \{1, \dots, n - 1\} \to K$가 있다. $K$가 유한집합이면 $n - 1 \le |K|$이므로 $K$의 나열을 제한한다. $K$가 유한집합이 아니면, $m$에 관한 [[mathematical-induction|귀납법]]으로 모든 $m \ge 0$에서 단사 $\{1, \dots, m\} \to K$가 있다. 단사 $\{1, \dots, m\} \to K$의 치역은 유한집합이므로 $K$와 다르고, 치역 밖의 원소를 $m + 1$에서의 값으로 두면 되기 때문이다. $v : \{1, \dots, n\} \to K^2$을
$$
\begin{aligned}
v_i &= (1, g(i)) \quad (1 \le i \le n - 1), \\
v_n &= (0, 1)
\end{aligned}
$$
로 정하자. $i < j \le n - 1$이고 $\alpha v_i + \beta v_j = 0$이면 $\alpha + \beta = 0$, $\alpha g(i) + \beta g(j) = 0$이므로 $\alpha(g(i) - g(j)) = 0$이고, $g(i) \ne g(j)$이므로 $\alpha = 0$, $\beta = 0$이다. $i \le n - 1$이고 $\alpha v_i + \beta v_n = 0$이면 첫 성분에서 $\alpha = 0$이고 둘째 성분에서 $\beta = 0$이다. 따라서 크기가 $2$인 부분집합은 모두 독립이다. $n \ge 2$이므로 크기가 $1$ 이하인 부분집합은 크기가 $2$인 부분집합에 들어 있어 독립이다. $\dim_K K^2 = 2$이므로 크기가 $3$ 이상인 부분집합은 종속이다([[dimension-over-a-field|체 위의 차원]]의 (5)의 (iii)). 곧 $M(v) = U_{2,n}$이다.

*거꾸로 $U_{2,n} = M(v)$라 하자.* $K$가 유한집합이 아니면 보일 것이 없으므로 $K$가 유한집합이라 하자. $\{1, 2\}$는 독립이고 $r_{M(v)}(\{1, \dots, n\}) = 2$이므로 (3)의 (ii)에 의해 모든 $i$에서 $v_i \in \operatorname{span}_K v(\{1, 2\})$이다. $v_i = \alpha_i v_1 + \beta_i v_2$로 쓰자($i = 1$이면 $\alpha_1 = 1$, $\beta_1 = 0$으로 잡는다). $i \ne 2$이면 $\{2, i\}$가 독립이므로 $\alpha_i \ne 0$이다. $X = \{1, \dots, n\} - \{2\}$에서 $K$로의 함수 $t$를 $t(i) = \alpha_i^{-1}\beta_i$로 정하면 $v_i = \alpha_i(v_1 + t(i)v_2)$이다. $i, j \in X$, $i \ne j$이고 $t(i) = t(j)$이면 $v_j = \alpha_j\alpha_i^{-1}v_i$이므로 $\{i, j\}$가 종속이 되어 모순이다. 따라서 $t$는 단사이고, [[image-of-finite-set|유한집합의 상]]의 (2)와 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $n - 1 = |X| \le |K|$이다.

$\mathbb{Z}_2$는 원소가 $2$개인 체이고([[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (2)), $4 \le 2 + 1$이 아니므로 $U_{2,4}$는 $\mathbb{Z}_2$ 위에서 표현 가능하지 않다.
:::

## 예시와 반례

:::example[평면의 벡터 다섯 개]
$K = \mathbb{R}$, $V = \mathbb{R}^2$이고 $v_1 = (1, 0)$, $v_2 = (0, 1)$, $v_3 = (1, 1)$, $v_4 = (2, 2)$, $v_5 = (0, 0)$이라 합시다. $5$는 고리이고, $v_4 = 2v_3$이므로 $3$과 $4$는 평행합니다. 기저는 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$이고 랭크는 $2$입니다. $\operatorname{cl}_{M(v)}(\{3\}) = \{3, 4, 5\}$는 직선 $\{(t, t)\}$ 위에 있는 벡터의 이름표를 모은 것입니다.
:::

:::example[원소가 둘인 체 위의 평면]
$\mathbb{Z}_2^2$에서 영이 아닌 벡터는 $([1], [0])$, $([0], [1])$, $([1], [1])$의 셋이고 어느 둘도 일차독립입니다. 이 셋의 선형 매트로이드는 $U_{2,3}$이고, 넷째 벡터를 더하면 그것은 영벡터이거나 셋 가운데 하나와 같아서 고리나 평행한 원소가 생깁니다. $U_{2,4}$가 $\mathbb{Z}_2$ 위에서 표현 가능하지 않은 까닭이 이것입니다.
:::

:::counterexample[벡터가 달라도 매트로이드는 같을 수 있다]
$\mathbb{R}^2$에서 $v_1 = (1, 0)$, $v_2 = (0, 1)$, $v_3 = (1, 1)$로 두든, $v_3$을 $(1, -5)$로 바꾸든 선형 매트로이드는 $U_{2,3}$입니다. 매트로이드에서 벡터를 되찾을 수는 없습니다.
:::

:::counterexample[체를 정하지 않으면 답이 없다]
"$U_{2,4}$는 표현 가능한가"라는 물음에는 체를 밝혀야 답할 수 있습니다. $\mathbb{Z}_2$ 위에서는 아니지만, 원소가 $3$개인 체 $\mathbb{Z}_3$ 위에서는 $(1, 0)$, $(1, 1)$, $(1, 2)$, $(0, 1)$이 $U_{2,4}$를 줍니다. $\mathbb{Z}_3$ 위에서도 $U_{2,5}$는 표현 가능하지 않습니다.
:::

## 확인 질문

:::check[$v_e$가 모두 $0_V$이면 $M(v)$는 어떤 매트로이드인가?]
독립집합이 $\emptyset$뿐인 매트로이드입니다. 모든 $e$가 고리이고 랭크는 $0$입니다. $\operatorname{span}_K v(A)$가 언제나 $\{0_V\}$이고 그 차원이 $0$이라는 것과 맞습니다.
:::

:::check[$E$ 위의 자유 매트로이드는 모든 체 위에서 표현 가능한가?]
그렇습니다. $|E| = n \ge 1$이면 $E$의 원소에 $K^n$의 표준기저를 하나씩 대응시키면 됩니다. $E = \emptyset$이면 어떤 $V$를 잡아도 됩니다.
:::
