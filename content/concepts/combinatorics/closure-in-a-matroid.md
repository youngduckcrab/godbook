---
title: 매트로이드의 폐포와 플랫
title_en: Closure and Flats in a Matroid
aliases: [매트로이드의 폐포, 플랫, 매트로이드의 플랫, 매클레인–슈타이니츠 교환, 매트로이드의 폐포 공리, closure in a matroid, flat of a matroid, span in a matroid, MacLane–Steinitz exchange]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드에서 부분집합 A 에 더해도 랭크가 늘지 않는 원소 전체의 집합을 A 의 폐포라 하고, 폐포가 자기 자신인 부분집합을 플랫이라 한다. 폐포는 A 를 품고, 포함을 지키고, 두 번 해도 같으며, 교환 성질을 갖는다. 거꾸로 이 네 성질을 갖는 함수는 정확히 한 매트로이드의 폐포이다.
requires: [set, subset, set-operations, family-of-sets, power-set, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, prime-number, well-ordering-principle, mathematical-induction, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid]
proof: full
sources:
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1 An introduction to matroids, Definition 8.4 (b), p.71; 8.2 The lattice of flats, Lemma 8.9 와 증명, p.74–76, Corollary 8.10 과 증명, p.76, Definition 8.11, p.77, Proposition 8.12 와 증명, p.77–79"
    checked: original
    note: "플랫을 같은 랭크를 갖는 더 큰 집합이 없는 부분집합으로 정하고, 폐포를 그것을 품는 플랫 전체의 교집합으로 정한다. 이 항목은 폐포를 랭크로 먼저 정하고 플랫을 폐포가 자기 자신인 집합으로 정하며, 두 방식이 같은 것을 준다는 것이 (1)의 (iv)와 (4)이다. Lemma 8.9 는 플랫을 회로로 나타낸 것으로 (3)에 가깝고, Corollary 8.10 은 (4)의 (ii)이다. Proposition 8.12 는 (1)의 성질들과 폐포의 랭크를 증명한다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 3, Definition 3.4, Definition 3.5 와 그다음의 폐포, p.8"
    checked: original
    note: "Definition 3.4 는 플랫을 원소를 하나라도 더하면 랭크가 커지는 부분집합으로 정한다. (4)의 (i)과 같다. 폐포는 그것을 품는 플랫 전체의 교집합으로 정한다. (4)의 (iii)과 같다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.2 Basic definitions, 플랫의 정의, p.111"
    checked: original
    note: "플랫을 밖의 원소를 더할 때마다 랭크가 커지는 부분집합으로 정한다. (4)의 (i)과 같다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Matroid.thy:757 (cl 의 정의), 812 (cl_mono), 939 (cl_cl_absorb), 976 (cl_augment), 1071 (clI'), 1096 (matroid_I)"
    checked: original
    note: "폐포를 이 항목과 같이 랭크가 늘지 않는 원소의 집합으로 정한다. 812, 939, 976 행이 차례로 (1)의 (ii), (1)의 (iii), (2)이다. 1071 행은 (6)의 증명의 첫째 보조 사실과 같고, 1096 행은 폐포의 네 조건에서 매트로이드를 얻는 (6)에 해당하는 정리이다. 거기서는 공통 원소가 가장 많은 쌍을 잡고, 이 항목은 차집합의 크기에 관한 귀납을 쓴다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Axioms/Closure.lean:13–23 (폐포의 조건), 51–69 (독립), 71–97 (늘리기), 101–116 (매트로이드), 122–151 (폐포가 처음 함수와 같음)"
    checked: original
    note: "폐포의 네 조건에 바탕 집합에 관한 조건과, 부분집합마다 그 안에 극대인 독립집합이 있다는 조건(102행)을 더해 매트로이드를 만들고 그 폐포가 처음 함수임을 보인다. (6)에 해당하는 형식 증명이고, 바탕 집합은 무한해도 된다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 작은 경우를 프로그램으로 전수 확인하고 설명 글의 거짓 문장과 출처 메모를 고쳤다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립집합의 모임 $\mathscr{I}_M$과 조건 (ㄱ), (ㄴ), (ㄷ), 독립과 종속은 [[matroid]]의 것이고, 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 것이다. [[set|집합]], [[subset|부분집합]], $\mathscr{P}(E)$는 [[power-set]], $A - B$는 [[set-operations|차집합]], 집합족의 교집합은 [[family-of-sets]]의 것이고, [[finite-set|유한집합]]의 $|A|$는 [[number-of-elements-is-unique|원소의 개수]]이다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이며, $A$와 $B$는 $E$의 부분집합이다.

**폐포와 플랫.** $M$에서 $A$의 **폐포**(closure)를
$$
\begin{aligned}
\operatorname{cl}_M(A) = \{&e \in E : \\
&r_M(A \cup \{e\}) = r_M(A)\}
\end{aligned}
$$
로 정한다. $E$의 부분집합 $F$가 $M$의 **플랫**(flat)인 것은 정확히 $\operatorname{cl}_M(F) = F$일 때이다. 매트로이드의 폐포에는 아래 첨자 $M$을 늘 붙인다. 위상공간의 폐포나 군의 켤레류와는 다른 것이다.

다음이 성립한다.

1. (폐포의 기본 성질)
   - (i) $A \subseteq \operatorname{cl}_M(A)$이다.
   - (ii) $A \subseteq B$이면 $\operatorname{cl}_M(A) \subseteq \operatorname{cl}_M(B)$이다.
   - (iii) $\operatorname{cl}_M(\operatorname{cl}_M(A)) = \operatorname{cl}_M(A)$이다.
   - (iv) $r_M(\operatorname{cl}_M(A)) = r_M(A)$이다. $A \subseteq B$일 때 $r_M(A) = r_M(B)$, $B \subseteq \operatorname{cl}_M(A)$, $\operatorname{cl}_M(A) = \operatorname{cl}_M(B)$는 서로 같은 조건이다.
2. (매클레인–슈타이니츠 교환) $e, f \in E$이고 $e \in \operatorname{cl}_M(A \cup \{f\})$이며 $e \notin \operatorname{cl}_M(A)$이면 $f \in \operatorname{cl}_M(A \cup \{e\})$이다.
3. (폐포와 독립집합, 회로) $e \in E$라 하자.
   - (i) $I$가 $A$의 부분집합인 독립집합이고 $|I| = r_M(A)$이면 $\operatorname{cl}_M(I) = \operatorname{cl}_M(A)$이다.
   - (ii) $I$가 독립집합이고 $e \notin I$이면, $e \in \operatorname{cl}_M(I)$인 것은 정확히 $I \cup \{e\}$가 종속일 때이다.
   - (iii) $e \notin A$이면, $e \in \operatorname{cl}_M(A)$인 것은 정확히 $e \in C \subseteq A \cup \{e\}$인 $M$의 회로 $C$가 있을 때이다.
4. (플랫)
   - (i) $F \subseteq E$가 플랫인 것은 정확히 모든 $e \in E - F$에서 $r_M(F \cup \{e\}) = r_M(F) + 1$일 때이다. $E$는 플랫이다.
   - (ii) $M$의 플랫들의 집합족의 교집합은 $M$의 플랫이다. 빈 집합족의 교집합은 $E$로 읽는다.
   - (iii) $\operatorname{cl}_M(A)$는 $A$를 품는 $M$의 플랫이고, $A$를 품는 $M$의 모든 플랫의 부분집합이다. 따라서 $\operatorname{cl}_M(A)$는 $A$를 품는 $M$의 플랫 전체의 교집합이다.
5. (폐포와 독립) $A$가 독립인 것은 정확히 모든 $e \in A$에서 $e \notin \operatorname{cl}_M(A - \{e\})$일 때이다.
6. (폐포의 조건이 매트로이드를 정한다) $E$가 유한집합이고 $\sigma : \mathscr{P}(E) \to \mathscr{P}(E)$가 (1)의 (i), (ii), (iii)과 (2)에서 $\operatorname{cl}_M$을 $\sigma$로 바꾼 네 조건을 모든 $A, B \subseteq E$와 모든 $e, f \in E$에서 만족한다고 하자. 그러면 $\operatorname{cl}_M = \sigma$인 $E$ 위의 매트로이드 $M$이 정확히 하나 있고, $\mathscr{I}_M$은 모든 $e \in I$에서 $e \notin \sigma(I - \{e\})$인 $I \in \mathscr{P}(E)$ 전체의 모임이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, the collection $\mathscr{I}_M$ of independent sets with conditions (ㄱ), (ㄴ), (ㄷ), and the words independent and dependent are as in the entry on matroids; circuits are as in the entry on circuits of a matroid, and the rank $r_M$ is as in the entry on the rank function of a matroid. Sets and subsets are as in their entries, $\mathscr{P}(E)$ is the power set, $A - B$ the difference, intersections of families of sets are as in the entry on families of sets, and $|A|$ is the number of elements of a finite set. Below, $M$ is a matroid, $E$ is its ground set, and $A$ and $B$ are subsets of $E$.

**Closure and flats.** The **closure** of $A$ in $M$ is defined by
$$
\begin{aligned}
\operatorname{cl}_M(A) = \{&e \in E : \\
&r_M(A \cup \{e\}) = r_M(A)\}.
\end{aligned}
$$
A subset $F$ of $E$ is a **flat** of $M$ exactly when $\operatorname{cl}_M(F) = F$. The closure in a matroid always carries the subscript $M$. It is different from the closure in a topological space and from a conjugacy class of a group.

The following hold.

1. (Basic properties of the closure)
   - (i) $A \subseteq \operatorname{cl}_M(A)$.
   - (ii) If $A \subseteq B$, then $\operatorname{cl}_M(A) \subseteq \operatorname{cl}_M(B)$.
   - (iii) $\operatorname{cl}_M(\operatorname{cl}_M(A)) = \operatorname{cl}_M(A)$.
   - (iv) $r_M(\operatorname{cl}_M(A)) = r_M(A)$. If $A \subseteq B$, then the conditions $r_M(A) = r_M(B)$, $B \subseteq \operatorname{cl}_M(A)$ and $\operatorname{cl}_M(A) = \operatorname{cl}_M(B)$ are equivalent.
2. (MacLane–Steinitz exchange) If $e, f \in E$, $e \in \operatorname{cl}_M(A \cup \{f\})$ and $e \notin \operatorname{cl}_M(A)$, then $f \in \operatorname{cl}_M(A \cup \{e\})$.
3. (Closure, independent sets and circuits) Let $e \in E$.
   - (i) If $I$ is an independent subset of $A$ with $|I| = r_M(A)$, then $\operatorname{cl}_M(I) = \operatorname{cl}_M(A)$.
   - (ii) If $I$ is an independent set and $e \notin I$, then $e \in \operatorname{cl}_M(I)$ exactly when $I \cup \{e\}$ is dependent.
   - (iii) If $e \notin A$, then $e \in \operatorname{cl}_M(A)$ exactly when there is a circuit $C$ of $M$ with $e \in C \subseteq A \cup \{e\}$.
4. (Flats)
   - (i) A subset $F \subseteq E$ is a flat exactly when $r_M(F \cup \{e\}) = r_M(F) + 1$ for every $e \in E - F$. The set $E$ is a flat.
   - (ii) The intersection of a family of flats of $M$ is a flat of $M$. The intersection of the empty family is read as $E$.
   - (iii) $\operatorname{cl}_M(A)$ is a flat of $M$ containing $A$, and it is a subset of every flat of $M$ containing $A$. Hence $\operatorname{cl}_M(A)$ is the intersection of all flats of $M$ containing $A$.
5. (Closure and independence) $A$ is independent exactly when $e \notin \operatorname{cl}_M(A - \{e\})$ for every $e \in A$.
6. (The closure conditions determine a matroid) Let $E$ be a finite set, and suppose that $\sigma : \mathscr{P}(E) \to \mathscr{P}(E)$ satisfies, for all $A, B \subseteq E$ and all $e, f \in E$, the four conditions obtained from (i), (ii), (iii) of (1) and from (2) by replacing $\operatorname{cl}_M$ by $\sigma$. Then there is exactly one matroid $M$ on $E$ with $\operatorname{cl}_M = \sigma$, and $\mathscr{I}_M$ is the collection of all $I \in \mathscr{P}(E)$ such that $e \notin \sigma(I - \{e\})$ for every $e \in I$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

벡터의 모임 $A$에 대하여 $A$가 생성하는 부분공간에 들어 있는 벡터를 모두 모은 것이 폐포입니다. 생성하는 부분공간 안의 벡터를 더해서는 차원이 늘지 않고, 밖의 벡터를 더하면 차원이 $1$ 늡니다. 플랫은 그렇게 다 모은 집합, 곧 부분공간에 해당합니다. 원점을 지나는 직선이나 평면에 놓인 벡터를 빠짐없이 모은 것을 떠올리면 됩니다.

(2)는 연립방정식을 풀어 본 사람에게 익숙한 일입니다. $e$를 $A$와 $f$로 나타낼 수 있는데 $A$만으로는 나타낼 수 없다면, 그 식에는 $f$가 실제로 나옵니다. 그러면 그 식을 $f$에 관하여 풀어 $f$를 $A$와 $e$로 나타낼 수 있습니다.

위상공간의 폐포와 닮은 데도 있고 다른 데도 있습니다. 둘 다 (1)의 (i), (ii), (iii)을 만족하지만, 위상공간에서는 두 집합의 합집합의 폐포가 언제나 폐포의 합집합과 같은 반면, 매트로이드에서는 다를 수 있습니다. 대신 (2)가 있습니다. 두 직선의 합집합은 평면이 아니라는 것을 생각하면 왜 다른지 보입니다.

## 증명

:::idea
(1)의 (iv)는 랭크 함수 항목의 (3)이고, 나머지는 준모듈러 부등식과 랭크가 한 번에 $1$ 넘게 늘지 않는다는 것에서 나온다. (3)은 $A$ 안의 가장 큰 독립집합과 기본 회로로 옮긴다. (6)은 $J \subseteq \sigma(I)$이면 $|J| \le |I|$라는 것을 원소를 하나씩 바꾸는 귀납으로 보인 뒤 (ㄷ)을 얻는다.
:::

:::hint
(2)의 가정에서 $r_M(A)$, $r_M(A \cup \{e\})$, $r_M(A \cup \{f\})$, $r_M(A \cup \{e, f\})$를 차례로 비교해 보세요. 앞의 하나와 나머지 셋의 두 값밖에 나오지 않습니다.
:::

:::hint
(6)에서 $e \in J - I$를 $J$에서 빼면 $\sigma(J - \{e\})$는 $I$를 모두 품을 수 없습니다. 빠진 $f \in I$를 $e$ 대신 넣어 보세요.
:::

:::proof
$r_M$의 성질은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 것이고, 아래에서 "랭크 함수의 (1)", "랭크 함수의 (2)", "랭크 함수의 (3)"은 그 항목의 번호이다.

**(1)의 증명.** (i): $e \in A$이면 $A \cup \{e\} = A$이다.

(iv)의 첫 문장: 모든 $e \in \operatorname{cl}_M(A)$에서 $r_M(A \cup \{e\}) = r_M(A)$이므로 랭크 함수의 (3)에 의해 $r_M(A \cup \operatorname{cl}_M(A)) = r_M(A)$이고, (i)에 의해 $A \cup \operatorname{cl}_M(A) = \operatorname{cl}_M(A)$이다.

(ii): $A \subseteq B$이고 $e \in \operatorname{cl}_M(A)$라 하자. $e \in B$이면 (i)에 의해 $e \in \operatorname{cl}_M(B)$이다. $e \notin B$이면 $B \cup (A \cup \{e\}) = B \cup \{e\}$이고 $B \cap (A \cup \{e\}) = A$이므로, 준모듈러 부등식(랭크 함수의 (2)의 (iii))에 의해
$$
\begin{aligned}
&r_M(B \cup \{e\}) + r_M(A) \\
&\quad \le r_M(B) + r_M(A \cup \{e\}) \\
&\quad = r_M(B) + r_M(A)
\end{aligned}
$$
이다. 따라서 $r_M(B \cup \{e\}) \le r_M(B)$이고, 랭크 함수의 (2)의 (ii)에 의해 두 값이 같으므로 $e \in \operatorname{cl}_M(B)$이다.

(iii): (i)에 의해 $\operatorname{cl}_M(A) \subseteq \operatorname{cl}_M(\operatorname{cl}_M(A))$이다. $e \in \operatorname{cl}_M(\operatorname{cl}_M(A))$이면
$$
\begin{aligned}
r_M(A) &\le r_M(A \cup \{e\}) \\
&\le r_M(\operatorname{cl}_M(A) \cup \{e\}) \\
&= r_M(\operatorname{cl}_M(A)) = r_M(A)
\end{aligned}
$$
이므로 $r_M(A \cup \{e\}) = r_M(A)$이고 $e \in \operatorname{cl}_M(A)$이다.

(iv)의 둘째 문장: $A \subseteq B$라 하자. $r_M(A) = r_M(B)$이고 $e \in B$이면 $r_M(A) \le r_M(A \cup \{e\}) \le r_M(B) = r_M(A)$이므로 $e \in \operatorname{cl}_M(A)$이다. 곧 $B \subseteq \operatorname{cl}_M(A)$이다. $B \subseteq \operatorname{cl}_M(A)$이면 (ii)와 (iii)에 의해 $\operatorname{cl}_M(A) \subseteq \operatorname{cl}_M(B) \subseteq \operatorname{cl}_M(\operatorname{cl}_M(A)) = \operatorname{cl}_M(A)$이므로 두 폐포가 같다. $\operatorname{cl}_M(A) = \operatorname{cl}_M(B)$이면 첫 문장에 의해 $r_M(A) = r_M(\operatorname{cl}_M(A)) = r_M(\operatorname{cl}_M(B)) = r_M(B)$이다.

**(2)의 증명.** $e \notin \operatorname{cl}_M(A)$이므로 랭크 함수의 (2)의 (iv)와 (Z1)에 의해 $r_M(A \cup \{e\}) = r_M(A) + 1$이다. $e \in \operatorname{cl}_M(A \cup \{f\})$이므로
$$
\begin{aligned}
&r_M(A \cup \{e, f\}) = r_M(A \cup \{f\}) \\
&\quad \le r_M(A) + 1 \\
&\quad = r_M(A \cup \{e\})
\end{aligned}
$$
이다. 한편 $r_M(A \cup \{e\}) \le r_M(A \cup \{e, f\})$이므로 두 값은 같고, $f \in \operatorname{cl}_M(A \cup \{e\})$이다.

**(3)의 증명.** (i): 랭크 함수의 (1)의 (ii)에 의해 $r_M(I) = |I| = r_M(A)$이고 $I \subseteq A$이므로 (1)의 (iv)에 의해 두 폐포가 같다.

(ii): $r_M(I) = |I|$이다. $I \cup \{e\}$가 독립이면 $r_M(I \cup \{e\}) = |I| + 1$이므로 $e \notin \operatorname{cl}_M(I)$이다. $I \cup \{e\}$가 종속이면 랭크 함수의 (1)의 (ii)에 의해 $r_M(I \cup \{e\}) \ne |I| + 1$이고, 랭크 함수의 (2)의 (iv)와 (Z1)에 의해 $r_M(I \cup \{e\}) = |I| = r_M(I)$이므로 $e \in \operatorname{cl}_M(I)$이다.

(iii): $e \in \operatorname{cl}_M(A)$라 하자. 랭크 함수의 (1)의 (i)에 의해 $|I| = r_M(A)$인 $A$의 부분집합 $I$로서 독립인 것이 있다. (i)에 의해 $e \in \operatorname{cl}_M(I)$이고 $e \notin I$이므로 (ii)에 의해 $I \cup \{e\}$는 종속이다. [[circuits-of-a-matroid|매트로이드의 회로]]의 (3)의 (i)에 의해 $e \in C \subseteq I \cup \{e\} \subseteq A \cup \{e\}$인 회로 $C$가 있다. 거꾸로 이런 회로 $C$가 있다고 하자. $I = C - \{e\}$는 $A$의 부분집합이고 독립이며 $I \cup \{e\} = C$는 종속이므로, (ii)에 의해 $e \in \operatorname{cl}_M(I)$이고 (1)의 (ii)에 의해 $e \in \operatorname{cl}_M(A)$이다.

**(4)의 증명.** (i): (1)의 (i)에 의해 $F$가 플랫인 것은 정확히 $E - F$의 원소가 하나도 $\operatorname{cl}_M(F)$에 들지 않을 때이고, 랭크 함수의 (2)의 (iv)와 (Z1)에 의해 $e \notin \operatorname{cl}_M(F)$인 것은 정확히 $r_M(F \cup \{e\}) = r_M(F) + 1$일 때이다. $F = E$이면 볼 $e$가 없다.

(ii): $\mathcal{A}$가 플랫들의 집합족이고 $D = \bigcap \mathcal{A}$라 하자. $\mathcal{A} = \emptyset$이면 $D = E$는 플랫이다. $F \in \mathcal{A}$이면 $D \subseteq F$이므로 $\operatorname{cl}_M(D) \subseteq \operatorname{cl}_M(F) = F$이다. $\mathcal{A} \ne \emptyset$일 때 이것이 모든 $F \in \mathcal{A}$에서 성립하므로 $\operatorname{cl}_M(D) \subseteq D$이고, (1)의 (i)에 의해 $\operatorname{cl}_M(D) = D$이다.

(iii): (1)의 (i)과 (iii)에 의해 $\operatorname{cl}_M(A)$는 $A$를 품는 플랫이다. $F$가 $A$를 품는 플랫이면 (1)의 (ii)에 의해 $\operatorname{cl}_M(A) \subseteq \operatorname{cl}_M(F) = F$이다. 따라서 $\operatorname{cl}_M(A)$는 그런 플랫 전체의 교집합의 부분집합이고, 자신이 그런 플랫 가운데 하나이므로 교집합과 같다.

**(5)의 증명.** $e \in A$이면 (3)의 (iii)을 $A - \{e\}$에 써서, $e \in \operatorname{cl}_M(A - \{e\})$인 것은 정확히 $e \in C \subseteq A$인 회로 $C$가 있을 때이다. 회로는 공집합이 아니므로(매트로이드의 회로의 (2)의 (i)), 모든 $e \in A$에서 $e \notin \operatorname{cl}_M(A - \{e\})$인 것은 정확히 $A$의 부분집합인 회로가 없을 때이고, 매트로이드의 회로의 (1)에 의해 이것은 $A$가 독립이라는 것과 같다.

**(6)의 증명.** $\mathscr{I}$를 진술에 적은 모임이라 하자. $\sigma$에 관한 네 조건을 차례로 품기, 단조, 두 번, 교환이라 부르겠다.

*첫째 보조 사실: $I \in \mathscr{I}$이고 $e \in E$, $e \notin \sigma(I)$이면 $I \cup \{e\} \in \mathscr{I}$이다.* 품기에 의해 $e \notin I$이다. $I \cup \{e\}$에서 $e$를 빼면 $I$이고 $e \notin \sigma(I)$이다. $f \in I$이고 $f \in \sigma((I \cup \{e\}) - \{f\})$라고 가정하자. $A = I - \{f\}$로 두면 $(I \cup \{e\}) - \{f\} = A \cup \{e\}$이므로 $f \in \sigma(A \cup \{e\})$이고, $I \in \mathscr{I}$이므로 $f \notin \sigma(A)$이다. 교환에 의해 $e \in \sigma(A \cup \{f\}) = \sigma(I)$가 되어 모순이다.

*둘째 보조 사실: $I, J \in \mathscr{I}$이고 $J \subseteq \sigma(I)$이면 $|J| \le |I|$이다.* 정수 $k \ge 0$에 관한 [[mathematical-induction]]으로 "$J \in \mathscr{I}$, $J \subseteq \sigma(I)$, $|J - I| = k$이면 $|J| \le |I|$"를 보인다($I$는 고정한다). $k = 0$이면 $J \subseteq I$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 성립한다. $k$에서 성립하고 $|J - I| = k + 1$이라 하자. $e \in J - I$를 하나 잡는다.

- $I \subseteq \sigma(J - \{e\})$라고 가정하면 단조와 두 번에 의해 $\sigma(I) \subseteq \sigma(\sigma(J - \{e\})) = \sigma(J - \{e\})$이고, $e \in J \subseteq \sigma(I)$이므로 $e \in \sigma(J - \{e\})$이다. 이것은 $J \in \mathscr{I}$와 모순이다. 따라서 $f \in I$이고 $f \notin \sigma(J - \{e\})$인 $f$가 있다.
- 품기에 의해 $f \notin J - \{e\}$이고, $e \notin I$이므로 $f \ne e$이다. 따라서 $f \notin J$이다.
- $e' \in J - \{e\}$이면 단조에 의해 $\sigma((J - \{e\}) - \{e'\}) \subseteq \sigma(J - \{e'\})$이고 $e' \notin \sigma(J - \{e'\})$이므로, $J - \{e\} \in \mathscr{I}$이다. 첫째 보조 사실에 의해 $J' = (J - \{e\}) \cup \{f\} \in \mathscr{I}$이다.
- $f \in I \subseteq \sigma(I)$이므로 $J' \subseteq \sigma(I)$이다. $J$에서 $e$를 빼고 $f \notin J$를 넣었으므로 $|J'| = |J|$이다([[adding-or-removing-an-element]]). $f \in I$이고 $e \notin I$이므로 $J' - I = (J - I) - \{e\}$이고 그 크기는 $k$이다.

귀납 가정에 의해 $|J| = |J'| \le |I|$이다.

*$(E, \mathscr{I})$는 매트로이드이다.* $\emptyset$에는 원소가 없으므로 (ㄱ)이 성립한다. $J \in \mathscr{I}$이고 $I \subseteq J$이면, $e \in I$에 대하여 단조에 의해 $\sigma(I - \{e\}) \subseteq \sigma(J - \{e\})$이므로 $e \notin \sigma(I - \{e\})$이다. 곧 (ㄴ)이 성립한다. $I, J \in \mathscr{I}$이고 $|I| < |J|$이면 둘째 보조 사실에 의해 $J \nsubseteq \sigma(I)$이므로 $e \in J$이고 $e \notin \sigma(I)$인 $e$가 있다. 품기에 의해 $e \in J - I$이고, 첫째 보조 사실에 의해 $I \cup \{e\} \in \mathscr{I}$이다. 따라서 (ㄷ)이 성립한다. 이 매트로이드를 $M$이라 하자.

*$\operatorname{cl}_M = \sigma$이다.* 먼저 $I \in \mathscr{I}$이면 $\operatorname{cl}_M(I) = \sigma(I)$임을 보인다. $I$의 원소는 두 집합에 모두 속한다. $e \in E - I$라 하자. $e \notin \sigma(I)$이면 첫째 보조 사실에 의해 $I \cup \{e\} \in \mathscr{I}$이다. 거꾸로 $I \cup \{e\} \in \mathscr{I}$이면 $\mathscr{I}$의 정의에 의해 $e \notin \sigma(I)$이다. 따라서 $e \in \sigma(I)$인 것은 정확히 $I \cup \{e\}$가 $M$의 종속집합일 때이고, (3)의 (ii)에 의해 이것은 $e \in \operatorname{cl}_M(I)$와 같다.

이제 $A \subseteq E$라 하고 $|I| = r_M(A)$인 $A$의 독립 부분집합 $I$를 잡는다. (3)의 (i)에 의해 $\operatorname{cl}_M(A) = \operatorname{cl}_M(I) = \sigma(I)$이다. $A \subseteq \operatorname{cl}_M(A) = \sigma(I)$이므로 단조와 두 번에 의해 $\sigma(I) \subseteq \sigma(A) \subseteq \sigma(\sigma(I)) = \sigma(I)$이다. 따라서 $\sigma(A) = \sigma(I) = \operatorname{cl}_M(A)$이다.

*하나뿐이다.* $N$이 $\operatorname{cl}_N = \sigma$인 $E$ 위의 매트로이드이면 (5)에 의해 $\mathscr{I}_N = \mathscr{I}$이므로 $N = M$이다.
:::

## 예시와 반례

:::example[균등 매트로이드 $U_{2,4}$의 폐포와 플랫]
크기가 $1$ 이하인 $A$에는 밖의 원소를 더할 때마다 랭크가 늘어나므로 $\operatorname{cl}_M(A) = A$입니다. 크기가 $2$ 이상이면 랭크가 이미 $2$이므로 $\operatorname{cl}_M(A) = \{1, 2, 3, 4\}$입니다. 플랫은 $\emptyset$, 한 원소 집합 넷, $\{1, 2, 3, 4\}$로 모두 여섯입니다.
:::

:::example[두 묶음에서 하나씩 고르는 매트로이드의 플랫]
$E = \{1, 2, 3, 4\}$이고 회로가 $\{1, 2\}$와 $\{3, 4\}$인 매트로이드에서는 $\operatorname{cl}_M(\{1\}) = \{1, 2\}$입니다. 회로 $\{1, 2\}$가 (3)의 (iii)의 $C$입니다. 플랫은 $\emptyset$, $\{1, 2\}$, $\{3, 4\}$, $E$ 넷입니다. $\{1\}$은 독립이지만 플랫이 아니고, $\{1, 2\}$는 플랫이지만 독립이 아닙니다.
:::

:::counterexample[두 플랫의 합집합]
플랫의 교집합은 플랫이지만 합집합은 그렇지 않을 수 있습니다. $U_{2,4}$에서 $\{1\}$과 $\{2\}$는 플랫인데 $\{1, 2\}$는 폐포가 전체이므로 플랫이 아닙니다. 이때 $\operatorname{cl}_M(\{1\}) \cup \operatorname{cl}_M(\{2\}) = \{1, 2\}$와 $\operatorname{cl}_M(\{1, 2\}) = \{1, 2, 3, 4\}$도 서로 다릅니다.
:::

:::counterexample[교환이 없는 폐포]
$E = \{1, 2\}$이고 $\sigma(\emptyset) = \emptyset$, $\sigma(\{1\}) = \{1\}$, $\sigma(\{2\}) = \sigma(\{1, 2\}) = \{1, 2\}$라 합시다. (1)의 (i), (ii), (iii)에 해당하는 조건은 모두 성립합니다. 그러나 $A = \emptyset$, $e = 1$, $f = 2$이면 $1 \in \sigma(\{2\})$이고 $1 \notin \sigma(\emptyset)$인데 $2 \notin \sigma(\{1\})$이므로 (2)에 해당하는 조건이 성립하지 않습니다. 이런 $\sigma$는 어떤 매트로이드의 폐포도 아닙니다.
:::

## 확인 질문

:::check[$\operatorname{cl}_M(\emptyset)$은 어떤 집합인가?]
$r_M(\emptyset) = 0$이므로 $r_M(\{e\}) = 0$인 $e$, 곧 $\{e\}$가 종속인 원소 $e$ 전체의 집합입니다. 독립집합의 모임이 $\{\emptyset\}$인 매트로이드에서는 $E$ 전체이고, 자유 매트로이드에서는 $\emptyset$입니다. (4)의 (iii)에 의해 이것은 모든 플랫의 부분집합입니다.
:::

:::check[$B$가 $M$의 기저이면 $\operatorname{cl}_M(B)$는 무엇인가? 거꾸로 $\operatorname{cl}_M(A) = E$이면 $A$는 기저인가?]
$r_M(B) = r_M(E)$이므로 (1)의 (iv)에 의해 $\operatorname{cl}_M(B) = \operatorname{cl}_M(E) = E$입니다. 거꾸로는 성립하지 않습니다. $A = E$이면 언제나 $\operatorname{cl}_M(A) = E$이지만 $E$가 독립이 아닐 수 있습니다. $\operatorname{cl}_M(A) = E$인 것은 $r_M(A) = r_M(E)$와 같고, 이것은 $A$가 기저를 품는다는 뜻입니다.
:::
