---
title: 매트로이드의 고리와 평행한 원소
title_en: Loops and Parallel Elements of a Matroid
aliases: [매트로이드의 고리, 쌍대고리, 매트로이드의 평행한 원소, 단순 매트로이드, loop of a matroid, coloop, parallel elements, simple matroid, isthmus of a matroid]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드에서 혼자서 종속인 원소를 고리, 모든 기저에 들어가는 원소를 쌍대고리라 하고, 고리가 아닌 두 원소가 함께 종속이면 평행하다고 한다. 쌍대고리는 어느 회로에도 들어가지 않는 원소이다. 평행은 고리가 아닌 원소를 묶음으로 나누고, 묶음은 랭크가 1 인 플랫에서 고리를 뺀 것이다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, equivalence-relation, equivalence-class, prime-number, well-ordering-principle, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, Definition 3.8, Definition 3.9, p.9; Section 4, Example 4.1 다음 문단, p.10"
    checked: original
    note: "Definition 3.8 은 고리, 평행한 원소, 단순 매트로이드를, Definition 3.9 는 쌍대고리를 정한다. 고리는 랭크가 0 인 원소이고 쌍대고리는 모든 기저에 들어가는 원소로, 이 항목의 뜻과 같다. 10쪽은 U_{0,1} 의 원소가 고리이고 U_{1,1} 의 원소가 쌍대고리라고 적는다. 예시 '균등 매트로이드가 단순할 조건'의 k = 0 인 경우와 k = n 인 경우에 해당한다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Basic definitions, 고리와 쌍대고리, 평행, 단순의 정의, p.113"
    checked: original
    note: "고리를 랭크가 0 인 원소로, 쌍대고리를 E − e 와 독립인 원소, 곧 r(E − e) = r − 1 인 원소로 정하고, 고리가 아닌 두 원소의 랭크가 1 이면 평행하다고 하며, 고리도 평행한 원소도 없는 매트로이드를 단순하다고 한다. (1), (2)와 (3)의 (i)에 의해 이 항목의 뜻과 같다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Loop.lean:70–120 (고리 전체의 집합, IsLoop 와 그 동치 조건), 471 (IsColoop), 512 (isColoop_tfae), 547 (isColoop_iff_forall_mem_isBase)"
    checked: original
    note: "고리 전체의 집합을 공집합의 폐포로 정하고 한 원소 집합이 회로라는 것 등과 같음을 보인다. (1)과 같은 내용이다. IsColoop 는 쌍대 매트로이드의 고리로 정한다. 이 항목은 쌍대를 쓰지 않고 모든 기저에 들어간다는 것으로 정하며, 547행이 두 조건이 같다는 것이다."
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1 An introduction to matroids, Definition 8.4 (d), p.72"
    checked: original
    note: "{e} 가 독립이 아닌 원소 e 를 loop 라 하고, loop 가 없는 매트로이드를 loopless 라 한다. 고리의 정의가 이 항목과 같다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립과 종속은 [[matroid]], 기저는 [[bases-of-a-matroid|매트로이드의 기저]], 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$과 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 것이다. [[set|집합]], [[subset|부분집합]], [[set-operations|차집합]] $A - B$는 각 항목의 것이고, [[finite-set|유한집합]]의 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이며 "크기"는 원소의 개수를 뜻한다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이며 $e, f \in E$이다.

**고리와 쌍대고리.** $\{e\}$가 종속이면 $e$를 $M$의 **고리**(loop)라 한다. $e$가 $M$의 모든 기저에 속하면 $e$를 $M$의 **쌍대고리**(coloop)라 한다.

**평행.** $e$와 $f$가 고리가 아니고 $e \ne f$이며 $\{e, f\}$가 종속이면 $e$와 $f$가 $M$에서 **평행하다**(parallel)고 한다.

**단순.** $M$에 고리도 평행한 두 원소도 없으면 $M$을 **단순 매트로이드**(simple matroid)라 한다.

다음이 성립한다.

1. (고리) 다음 조건은 서로 같다: $e$가 고리이다. $\{e\}$가 회로이다. $r_M(\{e\}) = 0$이다. $e \in \operatorname{cl}_M(\emptyset)$이다. $e$가 $M$의 어느 기저에도 속하지 않는다. 따라서 $\operatorname{cl}_M(\emptyset)$은 $M$의 고리 전체의 집합이다.
2. (쌍대고리) 다음 조건은 서로 같다: $e$가 쌍대고리이다. $e$가 $M$의 어느 회로에도 속하지 않는다. $r_M(E - \{e\}) = r_M(E) - 1$이다. $M$의 모든 독립집합 $I$에 대하여 $I \cup \{e\}$가 독립이다.
3. (평행과 랭크 $1$인 플랫) $E_0 = E - \operatorname{cl}_M(\emptyset)$을 고리가 아닌 원소 전체의 집합이라 하자.
   - (i) $e, f \in E_0$에 대하여 다음 조건은 서로 같다: $e = f$이거나 $e$와 $f$가 평행하다. $r_M(\{e, f\}) = 1$이다. $\operatorname{cl}_M(\{e\}) = \operatorname{cl}_M(\{f\})$이다. $f \in \operatorname{cl}_M(\{e\})$이다.
   - (ii) "$e = f$이거나 $e$와 $f$가 평행하다"는 $E_0$ 위의 [[equivalence-relation|동치관계]]이다. $e$의 [[equivalence-class|동치류]]는 $\operatorname{cl}_M(\{e\}) - \operatorname{cl}_M(\emptyset)$이다.
   - (iii) $M$의 랭크가 $1$인 플랫 $F$를 $F - \operatorname{cl}_M(\emptyset)$으로 보내는 함수는 $M$의 랭크가 $1$인 플랫 전체의 집합에서 (ii)의 동치류 전체의 집합으로의 [[injective-surjective-bijective|전단사]]이다.
4. (단순) 다음 조건은 서로 같다: $M$이 단순하다. $E$의 부분집합 가운데 크기가 $2$ 이하인 것은 모두 독립이다. $M$의 회로의 크기가 모두 $3$ 이상이다. $\operatorname{cl}_M(\emptyset) = \emptyset$이고 모든 $e \in E$에서 $\operatorname{cl}_M(\{e\}) = \{e\}$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, independence and dependence are as in the entry on matroids, bases as in the entry on bases of a matroid, circuits as in the entry on circuits of a matroid, the rank $r_M$ as in the entry on the rank function of a matroid, and the closure $\operatorname{cl}_M$ and flats as in the entry on closure and flats in a matroid. Sets, subsets and differences $A - B$ are as in their entries, $|A|$ is the number of elements of a finite set, and "size" means the number of elements. Below, $M$ is a matroid, $E$ is its ground set, and $e, f \in E$.

**Loops and coloops.** If $\{e\}$ is dependent, $e$ is called a **loop** of $M$. If $e$ belongs to every basis of $M$, $e$ is called a **coloop** of $M$.

**Parallel elements.** If $e$ and $f$ are not loops, $e \ne f$, and $\{e, f\}$ is dependent, then $e$ and $f$ are said to be **parallel** in $M$.

**Simple matroids.** If $M$ has no loops and no two parallel elements, $M$ is called a **simple matroid**.

The following hold.

1. (Loops) The following conditions are equivalent: $e$ is a loop; $\{e\}$ is a circuit; $r_M(\{e\}) = 0$; $e \in \operatorname{cl}_M(\emptyset)$; $e$ belongs to no basis of $M$. Hence $\operatorname{cl}_M(\emptyset)$ is the set of all loops of $M$.
2. (Coloops) The following conditions are equivalent: $e$ is a coloop; $e$ belongs to no circuit of $M$; $r_M(E - \{e\}) = r_M(E) - 1$; $I \cup \{e\}$ is independent for every independent set $I$ of $M$.
3. (Parallel elements and flats of rank $1$) Let $E_0 = E - \operatorname{cl}_M(\emptyset)$ be the set of all elements that are not loops.
   - (i) For $e, f \in E_0$ the following conditions are equivalent: $e = f$ or $e$ and $f$ are parallel; $r_M(\{e, f\}) = 1$; $\operatorname{cl}_M(\{e\}) = \operatorname{cl}_M(\{f\})$; $f \in \operatorname{cl}_M(\{e\})$.
   - (ii) "$e = f$ or $e$ and $f$ are parallel" is an equivalence relation on $E_0$. The equivalence class of $e$ is $\operatorname{cl}_M(\{e\}) - \operatorname{cl}_M(\emptyset)$.
   - (iii) The function sending a flat $F$ of $M$ of rank $1$ to $F - \operatorname{cl}_M(\emptyset)$ is a bijection from the set of all flats of $M$ of rank $1$ to the set of all equivalence classes of (ii).
4. (Simplicity) The following conditions are equivalent: $M$ is simple; every subset of $E$ of size at most $2$ is independent; every circuit of $M$ has size at least $3$; $\operatorname{cl}_M(\emptyset) = \emptyset$ and $\operatorname{cl}_M(\{e\}) = \{e\}$ for every $e \in E$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

벡터의 모임에서 영벡터는 혼자 있어도 일차종속입니다. 고리는 영벡터의 자리에 있는 원소입니다. 두 벡터가 $0$이 아니고 서로의 상수배이면 둘이 함께 일차종속인데, 이것이 평행입니다. 같은 직선 위의 벡터들이 한 묶음이 되고, 그 직선이 랭크가 $1$인 플랫입니다. 플랫에는 고리도 늘 끼어 있으므로 묶음을 얻으려면 고리를 빼야 합니다.

쌍대고리는 고리와 반대쪽 끝에 있습니다. 고리는 어느 기저에도 못 들어가고, 쌍대고리는 어느 기저에도 빠지지 않습니다. 다른 원소들로는 결코 만들어 낼 수 없는 방향을 혼자 맡고 있는 원소입니다. 그래서 다른 원소와 얽힌 관계, 곧 회로에 나타나지 않습니다.

고리라는 이름은 그림으로도 떠올릴 수 있습니다. 한 꼭짓점에서 나와 같은 꼭짓점으로 돌아오는 변을 그리면 그 변 하나로 닫힌 길이 됩니다. 매트로이드의 고리도 혼자서 회로를 이룹니다. 이 사이트의 그래프에는 그런 변이 없지만 매트로이드에는 고리가 있을 수 있습니다.

## 증명

:::idea
(1)과 (4)는 정의를 랭크, 폐포, 회로의 말로 옮긴 것이다. (2)는 회로에서 $e$를 뺀 독립집합을 기저로 늘리면 $e$가 빠진 기저를 얻는다는 것이 핵심이다. (3)은 평행을 폐포가 같다는 조건으로 바꾸면 동치관계인 것이 바로 보인다.
:::

:::hint
(2)에서 $e$를 품는 회로 $C$가 있으면 $C - \{e\}$를 품는 기저를 생각해 보세요. 그 기저에 $e$도 있을 수 있을까요?
:::

:::proof
**(1)의 증명.** $\{e\}$의 부분집합 가운데 $\{e\}$와 다른 것은 $\emptyset$뿐이고 $\emptyset$은 독립이므로, $\{e\}$가 종속인 것과 $\{e\}$가 회로인 것은 같다. [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1)의 (ii)에 의해 $\{e\}$가 독립인 것은 정확히 $r_M(\{e\}) = 1$일 때이고, 그 항목의 (2)의 (i)에 의해 $0 \le r_M(\{e\}) \le 1$이므로 $\{e\}$가 종속인 것은 정확히 $r_M(\{e\}) = 0$일 때이다. $r_M(\emptyset) = 0$이므로 폐포의 정의에 의해 이것은 $e \in \operatorname{cl}_M(\emptyset)$과 같다. [[bases-of-a-matroid|매트로이드의 기저]]의 (1)의 (i)에 의해 $\{e\}$가 독립인 것은 정확히 $\{e\}$를 품는 기저가 있을 때이므로, $\{e\}$가 종속인 것은 정확히 $e$가 어느 기저에도 속하지 않을 때이다.

**(2)의 증명.** 첫째 조건에서 둘째 조건: $e \in C$인 회로 $C$가 있다고 하자. $C - \{e\}$는 독립이므로 이것을 품는 기저 $B$가 있다. $e \in B$이면 $C \subseteq B$가 되어 $C$가 독립이 되므로 $e \notin B$이고, $e$는 쌍대고리가 아니다.

둘째 조건에서 넷째 조건: $I$가 독립집합인데 $I \cup \{e\}$가 종속이라고 가정하자. [[circuits-of-a-matroid|매트로이드의 회로]]의 (3)의 (i)에 의해 $e$를 품는 회로 $C_M(I, e)$가 있으므로 둘째 조건에 어긋난다.

넷째 조건에서 첫째 조건: $B$가 기저이면 $B \cup \{e\}$가 독립이므로 기저의 정의에 의해 $B \cup \{e\} = B$, 곧 $e \in B$이다.

첫째 조건과 셋째 조건: 랭크 함수 항목의 (1)의 (iii)에 의해, $E - \{e\}$가 기저를 품는 것, 곧 $e$가 빠진 기저가 있는 것은 정확히 $r_M(E - \{e\}) = r_M(E)$일 때이다. 그 항목의 (2)의 (iv)를 $A = E - \{e\}$에 쓰면 $r_M(E) - 1 \le r_M(E - \{e\}) \le r_M(E)$이고, (Z1)에 의해 $r_M(E - \{e\})$는 $r_M(E) - 1$이거나 $r_M(E)$이다. 따라서 $e$가 쌍대고리인 것은 정확히 $r_M(E - \{e\}) = r_M(E) - 1$일 때이다.

**(3)의 증명.** (i): $e, f \in E_0$이면 (1)에 의해 $r_M(\{e\}) = r_M(\{f\}) = 1$이다. $1 \le r_M(\{e, f\})$이므로, $e \ne f$일 때 $\{e, f\}$가 종속인 것은 $r_M(\{e, f\}) \ne 2$, 곧 $r_M(\{e, f\}) = 1$과 같다. $e = f$이면 $r_M(\{e, f\}) = 1$이다. 따라서 첫째 조건과 둘째 조건은 같다. $r_M(\{e, f\}) = 1 = r_M(\{e\})$인 것은 폐포의 정의에 의해 $f \in \operatorname{cl}_M(\{e\})$와 같으므로 둘째 조건과 넷째 조건은 같다. 둘째 조건이 성립하면 $r_M(\{e\}) = r_M(\{e, f\}) = r_M(\{f\})$이므로 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (1)의 (iv)를 $\{e\} \subseteq \{e, f\}$와 $\{f\} \subseteq \{e, f\}$에 써서 $\operatorname{cl}_M(\{e\}) = \operatorname{cl}_M(\{e, f\}) = \operatorname{cl}_M(\{f\})$를 얻는다. 셋째 조건이 성립하면 $f \in \operatorname{cl}_M(\{f\}) = \operatorname{cl}_M(\{e\})$이므로 넷째 조건이 성립한다.

(ii): (i)에 의해 이 관계는 $\operatorname{cl}_M(\{e\}) = \operatorname{cl}_M(\{f\})$라는 관계이고, 등식은 반사적, 대칭적, 추이적이므로 동치관계이다. $e$의 동치류는 (i)의 넷째 조건에 의해 $f \in \operatorname{cl}_M(\{e\})$인 $f \in E_0$ 전체, 곧 $\operatorname{cl}_M(\{e\}) - \operatorname{cl}_M(\emptyset)$이다.

(iii): $F$가 랭크가 $1$인 플랫이라 하자. 크기가 $1$인 독립집합 $\{e\} \subseteq F$가 있고, $r_M(\{e\}) = 1 = r_M(F)$이므로 폐포 항목의 (1)의 (iv)에 의해 $\operatorname{cl}_M(\{e\}) = \operatorname{cl}_M(F) = F$이다. $e \in E_0$이고, (ii)에 의해 $F - \operatorname{cl}_M(\emptyset)$은 $e$의 동치류이다. 따라서 이 함수의 값은 동치류이다. $e \in E_0$이면 $\operatorname{cl}_M(\{e\})$는 폐포 항목의 (4)의 (iii)과 (1)의 (iv)에 의해 랭크가 $1$인 플랫이고 이 함수는 그것을 $e$의 동치류로 보내므로, 이 함수는 전사이다. $F$가 플랫이면 폐포 항목의 (1)의 (ii)에 의해 $\operatorname{cl}_M(\emptyset) \subseteq \operatorname{cl}_M(F) = F$이므로 $F = (F - \operatorname{cl}_M(\emptyset)) \cup \operatorname{cl}_M(\emptyset)$이고, $F - \operatorname{cl}_M(\emptyset)$이 $F$를 정한다. 따라서 이 함수는 단사이다.

**(4)의 증명.** 첫째 조건과 둘째 조건: $\emptyset$은 언제나 독립이다. 크기가 $1$인 부분집합이 모두 독립인 것은 고리가 없다는 것과 같고, 고리가 없을 때 크기가 $2$인 부분집합이 모두 독립인 것은 평행한 두 원소가 없다는 것과 같다.

둘째 조건과 셋째 조건: 크기가 $2$ 이하인 부분집합이 모두 독립이면 종속집합인 회로의 크기는 $3$ 이상이다. 거꾸로 회로의 크기가 모두 $3$ 이상이면 크기가 $2$ 이하인 부분집합은 회로를 품지 않으므로 매트로이드의 회로의 (1)에 의해 독립이다.

첫째 조건과 넷째 조건: $M$이 단순하면 고리가 없으므로 (1)에 의해 $\operatorname{cl}_M(\emptyset) = \emptyset$이고 $E_0 = E$이다. 평행한 두 원소가 없으므로 (ii)의 동치류는 모두 한 원소 집합이고 $\operatorname{cl}_M(\{e\}) = \{e\}$이다. 거꾸로 넷째 조건이 성립하면 (1)에 의해 고리가 없고, (3)의 (i)에 의해 $e \ne f$이면 $f \notin \operatorname{cl}_M(\{e\})$이므로 $e$와 $f$는 평행하지 않다.
:::

## 예시와 반례

:::example[고리, 쌍대고리, 평행한 원소가 모두 있는 매트로이드]
$E = \{1, 2, 3, 4\}$이고 기저가 $\{1, 2\}$와 $\{1, 3\}$인 매트로이드를 봅시다. 교환 조건은 $2$와 $3$을 맞바꾸는 것으로 성립합니다. $4$는 어느 기저에도 없으므로 고리이고, $1$은 두 기저에 모두 있으므로 쌍대고리입니다. $\{2\}$와 $\{3\}$은 독립이고 $\{2, 3\}$은 어느 기저에도 들어가지 않아 종속이므로 $2$와 $3$은 평행합니다. 회로는 $\{4\}$와 $\{2, 3\}$ 둘이고 $1$은 어디에도 없습니다. 랭크가 $1$인 플랫은 $\{1, 4\}$와 $\{2, 3, 4\}$이고, 고리 $4$를 빼면 동치류 $\{1\}$과 $\{2, 3\}$이 됩니다.
:::

:::example[균등 매트로이드가 단순할 조건]
$U_{k,n}$에서 $n \ge 2$이면 단순한 것은 정확히 $k \ge 2$일 때입니다. $k = 0$이면 모든 원소가 고리이고, $k = 1$이면 고리는 없지만 서로 다른 두 원소가 언제나 평행합니다. $U_{1,1}$과 $U_{0,0}$은 $k$가 $2$보다 작아도 단순합니다. $k = n \ge 1$이면 모든 원소가 쌍대고리입니다.
:::

:::counterexample[고리를 빼지 않은 평행]
고리까지 넣어 "$e = f$이거나 $\{e, f\}$가 종속이다"라고 하면 추이적이 아닐 수 있습니다. $E = \{1, 2, 3\}$이고 독립집합이 $\{1, 2\}$의 부분집합 전체인 매트로이드에서 $3$은 고리입니다. $\{1, 3\}$과 $\{3, 2\}$는 종속이지만 $\{1, 2\}$는 독립입니다. 그래서 평행은 고리가 아닌 원소 사이에서만 정합니다.
:::

## 확인 질문

:::check[한 원소가 고리이면서 쌍대고리일 수 있는가?]
없습니다. 매트로이드에는 기저가 적어도 하나 있습니다. 쌍대고리는 그 기저에 속하고 고리는 속하지 않으므로 둘 다일 수 없습니다.
:::

:::check[서로 평행한 두 원소 가운데 하나가 쌍대고리일 수 있는가?]
없습니다. $e$와 $f$가 평행하면 $\{e, f\}$는 종속이고 그 진부분집합 $\emptyset$, $\{e\}$, $\{f\}$는 독립이므로 $\{e, f\}$는 회로입니다. 쌍대고리는 (2)에 의해 어느 회로에도 속하지 않습니다.
:::
