---
title: 매트로이드의 제한, 축약, 마이너
title_en: Restriction, Contraction, and Minors of a Matroid
aliases: [매트로이드의 제한, 매트로이드의 삭제, 매트로이드의 축약, 매트로이드의 마이너, restriction of a matroid, deletion, contraction, minor of a matroid]
kind: definition
field: combinatorics
msc: ["05B35"]
level: undergrad
summary: 매트로이드의 바탕 집합을 줄이는 방법으로 부분집합 안의 독립집합만 남기는 제한(삭제)과, 부분집합을 이미 고른 것으로 치고 나머지의 랭크를 재는 축약이 있다. 둘을 이어 얻는 매트로이드가 마이너이다. 두 조작은 순서를 바꾸어도 되고 쌍대에서 서로 바뀐다. 한 원소의 삭제와 축약이 같은 것은 정확히 고리이거나 쌍대고리일 때이다.
requires: [set, subset, set-operations, power-set, finite-set, number-of-elements-is-unique, disjoint-union-count, prime-number, well-ordering-principle, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements, dual-matroid]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.4 Basic constructions, Proposition/Definition 7.4.3, 7.4.4, p.115"
    checked: original
    note: "원소 하나의 삭제와 축약을 독립집합으로 정하고, 순서를 바꾸어도 된다는 것((3)), 랭크 함수, 삭제의 쌍대가 쌍대의 축약이라는 것((4))을 증명 없이 적는다. 여기서는 축약을 랭크 함수로 정하고 독립집합의 조건을 (2)로 얻는다."
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "5.1 Deletion and Contraction, p.15–16"
    checked: original
    note: "삭제와 축약을 랭크 함수로 정하며, 고리가 아닌 원소를 축약한 매트로이드의 기저((2)의 (ii))도 적혀 있다. 정의의 꼴은 여기와 같다. 마이너의 정의는 Definition 5.1(p.16)이다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.3 (제한과 축약)"
    checked: original
    note: "제한과 축약의 독립집합을 적고, 축약의 독립집합이 극대 독립집합을 고르는 방법에 따라 달라지지 않는다고 적는다. (2)의 (i)이다. 먼저 제한하고 다음에 축약한 매트로이드를 기호 하나로 적는다. 여기의 마이너와 같은 꼴이다."
  - ref: mathlib4-matroids-and-order
    loc: "Mathlib/Combinatorics/Matroid/Minor/Contract.lean:62 (정의), 72 (dual_delete), 76 (dual_contract), 83 (contract_contract), 260 (독립집합), 425 (contract_closure_eq); Minor/Delete.lean:51, 91, 134"
    checked: original
    note: "축약을 쌍대에서 삭제한 것의 쌍대로 정하고 (2), (3), (4), (6)에 해당하는 사실을 형식 증명한다. 정의의 출발점이 여기와 다르다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립집합의 모임 $\mathscr{I}_M$은 [[matroid]], 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$과 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 고리와 쌍대고리는 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]], 쌍대 매트로이드 $M^{*}$는 [[dual-matroid|쌍대 매트로이드]]의 것이다. $A - B$는 [[set-operations|차집합]]이고, [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다. 아래에서 $M$은 매트로이드이고 $E$는 $M$의 바탕 집합이다.

**제한과 삭제.** $F \subseteq E$일 때, $F$와 $\{I \in \mathscr{I}_M : I \subseteq F\}$의 쌍을 $M|_F$로 쓰고 $M$의 $F$로의 **제한**(restriction)이라 한다. $A \subseteq E$일 때 $M|_{E-A}$를 $M - A$로 쓰고 $M$에서 $A$를 **삭제**(deletion)한 매트로이드라 한다.

**축약.** $A \subseteq E$일 때, 모든 $X \subseteq E - A$에서 랭크가
$$
r_{M/A}(X) = r_M(X \cup A) - r_M(A)
$$
인 $E - A$ 위의 매트로이드를 $M/A$로 쓰고 $M$에서 $A$를 **축약**(contraction)한 매트로이드라 한다. 이 기호들은 함수의 제한이나 군의 몫 $G/N$과 관계가 없다.

**마이너.** $A \subseteq F \subseteq E$일 때 $(M|_F)/A$ 꼴의 매트로이드를 $M$의 **마이너**(minor)라 한다.

다음이 성립한다. 아래에서 $A \subseteq E$이다.

1. (둘 다 매트로이드이다)
   - (i) $F \subseteq E$이면 $M|_F$는 $F$ 위의 매트로이드이다. $X \subseteq F$에 대하여 $r_{M|_F}(X) = r_M(X)$이고 $\operatorname{cl}_{M|_F}(X) = \operatorname{cl}_M(X) \cap F$이다. $M|_F$의 회로는 $F$의 부분집합인 $M$의 회로이다.
   - (ii) 축약의 랭크 식을 만족하는 $E - A$ 위의 매트로이드가 정확히 하나 있다.
2. (축약의 독립집합)
   - (i) $B_A$가 $A$의 부분집합인 $M$의 독립집합이고 $|B_A| = r_M(A)$라 하자. $I \subseteq E - A$가 $M/A$에서 독립인 것은 정확히 $I \cup B_A$가 $M$에서 독립일 때이다. 특히 $A$가 독립이면, 정확히 $I \cup A$가 $M$에서 독립일 때이다.
   - (ii) $e \in E$가 고리가 아니면, $M/\{e\}$의 기저는 $e$를 포함하는 $M$의 기저 $B$에 대한 $B - \{e\}$이고 $r(M/\{e\}) = r(M) - 1$이다.
3. (순서) $A, B \subseteq E$이고 $A \cap B = \emptyset$이면
   $$
   \begin{aligned}
   (M - A) - B &= M - (A \cup B), \\
   (M/A)/B &= M/(A \cup B), \\
   (M/A) - B &= (M - B)/A
   \end{aligned}
   $$
   이다. 따라서 $M$의 마이너의 마이너는 $M$의 마이너이다.
4. (쌍대) $(M - A)^{*} = M^{*}/A$이고 $(M/A)^{*} = M^{*} - A$이다.
5. (고리와 쌍대고리) $e \in E$라 하자.
   - (i) $e$가 고리이면 모든 $X \subseteq E - \{e\}$에서 $r_M(X \cup \{e\}) = r_M(X)$이고, $e$가 쌍대고리이면 모든 $X \subseteq E - \{e\}$에서 $r_M(X \cup \{e\}) = r_M(X) + 1$이다.
   - (ii) $M/\{e\} = M - \{e\}$인 것은 정확히 $e$가 고리이거나 쌍대고리일 때이다.
6. (축약의 폐포와 플랫) $X \subseteq E - A$이면 $\operatorname{cl}_{M/A}(X) = \operatorname{cl}_M(X \cup A) - A$이다. $M/A$의 플랫은 $A$를 품는 $M$의 플랫 $F$에 대한 $F - A$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets and the collection $\mathscr{I}_M$ of independent sets are as in the entry on matroids; bases and $r(M)$, circuits, the rank $r_M$, the closure $\operatorname{cl}_M$ and flats, loops and coloops, and the dual matroid $M^{*}$ are as in their entries. $A - B$ is the set difference, and the number of elements of a finite set $A$ is written $|A|$. Below, $M$ is a matroid and $E$ is its ground set.

**Restriction and deletion.** For $F \subseteq E$, the pair of $F$ and $\{I \in \mathscr{I}_M : I \subseteq F\}$ is written $M|_F$ and called the **restriction** of $M$ to $F$. For $A \subseteq E$, we write $M - A$ for $M|_{E-A}$ and call it the matroid obtained from $M$ by **deletion** of $A$.

**Contraction.** For $A \subseteq E$, the matroid on $E - A$ whose rank is
$$
r_{M/A}(X) = r_M(X \cup A) - r_M(A)
$$
for every $X \subseteq E - A$ is written $M/A$ and called the matroid obtained from $M$ by **contraction** of $A$. These symbols have nothing to do with restrictions of functions or with quotients $G/N$ of groups.

**Minor.** For $A \subseteq F \subseteq E$, a matroid of the form $(M|_F)/A$ is called a **minor** of $M$.

The following hold. Below, $A \subseteq E$.

1. (Both are matroids)
   - (i) If $F \subseteq E$, then $M|_F$ is a matroid on $F$. For $X \subseteq F$ we have $r_{M|_F}(X) = r_M(X)$ and $\operatorname{cl}_{M|_F}(X) = \operatorname{cl}_M(X) \cap F$. The circuits of $M|_F$ are the circuits of $M$ that are subsets of $F$.
   - (ii) There is exactly one matroid on $E - A$ satisfying the rank formula of the contraction.
2. (Independent sets of a contraction)
   - (i) Let $B_A$ be an independent set of $M$ with $B_A \subseteq A$ and $|B_A| = r_M(A)$. Then $I \subseteq E - A$ is independent in $M/A$ exactly when $I \cup B_A$ is independent in $M$. In particular, if $A$ is independent, this is so exactly when $I \cup A$ is independent in $M$.
   - (ii) If $e \in E$ is not a loop, then the bases of $M/\{e\}$ are the sets $B - \{e\}$ for the bases $B$ of $M$ containing $e$, and $r(M/\{e\}) = r(M) - 1$.
3. (Order of operations) If $A, B \subseteq E$ and $A \cap B = \emptyset$, then
   $$
   \begin{aligned}
   (M - A) - B &= M - (A \cup B), \\
   (M/A)/B &= M/(A \cup B), \\
   (M/A) - B &= (M - B)/A.
   \end{aligned}
   $$
   Hence a minor of a minor of $M$ is a minor of $M$.
4. (Duality) $(M - A)^{*} = M^{*}/A$ and $(M/A)^{*} = M^{*} - A$.
5. (Loops and coloops) Let $e \in E$.
   - (i) If $e$ is a loop, then $r_M(X \cup \{e\}) = r_M(X)$ for every $X \subseteq E - \{e\}$, and if $e$ is a coloop, then $r_M(X \cup \{e\}) = r_M(X) + 1$ for every $X \subseteq E - \{e\}$.
   - (ii) $M/\{e\} = M - \{e\}$ exactly when $e$ is a loop or a coloop.
6. (Closure and flats of a contraction) If $X \subseteq E - A$, then $\operatorname{cl}_{M/A}(X) = \operatorname{cl}_M(X \cup A) - A$. The flats of $M/A$ are the sets $F - A$ for the flats $F$ of $M$ containing $A$.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

삭제는 원소를 그냥 버리는 것입니다. 남은 원소들 사이의 독립과 종속은 그대로입니다. 축약은 원소를 이미 골라 둔 것으로 치는 것입니다. $A$를 다 가졌다고 하고, 거기에 $X$를 더하면 랭크가 얼마나 더 늘어나는지를 새 랭크로 삼습니다. 그래서 $A$가 이미 해결해 버린 원소는 축약한 매트로이드에서 고리가 됩니다.

벡터로 말하면 삭제는 벡터 몇 개를 지우는 것이고, 축약은 $A$의 벡터들의 방향을 모두 $0$으로 눌러 버리고 나머지를 보는 것입니다. 그래프로 말하면 삭제는 변을 지우는 것이고, 축약은 변의 두 끝을 한 꼭짓점으로 합치는 것입니다. 다만 두 꼭짓점을 합치면 겹친 변이 생길 수 있어서 이 사이트의 그래프를 벗어납니다.

두 조작은 쌍대에서 서로 자리를 바꿉니다. 처음에 "이미 골랐다"고 치는 것은 여집합에서 보면 "버렸다"는 것이기 때문입니다. 원소 하나를 삭제한 것과 축약한 것은 대개 다르고, 이 두 작은 매트로이드로 큰 매트로이드의 값을 계산하는 점화식이 여러 곳에서 쓰입니다. 두 조작이 같아지는 예외가 고리와 쌍대고리입니다.

## 증명

:::idea
제한은 정의에서 바로 매트로이드이다. 축약은 $r_M(X \cup A) - r_M(A)$가 랭크의 세 조건을 만족하는지 확인한다. 나머지는 거의 모두 두 매트로이드의 랭크 함수를 적어 같은지 보는 계산이다. 랭크 함수가 같으면 매트로이드가 같다.
:::

:::hint
$(X \cap Y) \cup A$를 $X \cup A$와 $Y \cup A$로 적어 보십시오. 축약의 준모듈러 부등식이 여기서 나옵니다.
:::

:::hint
(2)의 (i)에서 $I \cup B_A$의 폐포는 $A$를 품습니까? 그렇다면 $r_M(I \cup A)$와 $r_M(I \cup B_A)$는 어떤 관계입니까?
:::

:::proof
바탕 집합이 같은 두 매트로이드는 랭크 함수가 같으면 같다([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1)의 (ii)). 아래에서 이것을 되풀이해 쓴다.

**(1)의 증명.** (i): (ㄱ), (ㄴ), (ㄷ)에 나오는 집합이 모두 $F$의 부분집합이면 결론의 집합도 $F$의 부분집합이므로 세 조건이 $M$에서 물려진다. $X \subseteq F$의 부분집합 가운데 $M|_F$에서 독립인 것과 $M$에서 독립인 것이 같으므로 랭크와 회로에 관한 말이 나온다. $e \in F$이면 $e \in \operatorname{cl}_{M|_F}(X)$인 것과 $e \in \operatorname{cl}_M(X)$인 것은 모두 $r_M(X \cup \{e\}) = r_M(X)$이다.

(ii): $X \subseteq E - A$에 대하여 $\rho(X) = r_M(X \cup A) - r_M(A)$라 하고, 랭크의 세 조건([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (2)의 (i)–(iii))을 확인한다. $r_M(X \cup A) \ge r_M(A)$이므로 $\rho(X) \ge 0$이다. $X \cap A = \emptyset$이므로 준모듈러 부등식에 의해 $r_M(X \cup A) \le r_M(X) + r_M(A) \le |X| + r_M(A)$이고 $\rho(X) \le |X|$이다. $X \subseteq Y$이면 $\rho(X) \le \rho(Y)$이다. $X, Y \subseteq E - A$이면
$$
\begin{aligned}
(X \cup A) \cup (Y \cup A) &= (X \cup Y) \cup A, \\
(X \cup A) \cap (Y \cup A) &= (X \cap Y) \cup A
\end{aligned}
$$
이므로 $r_M$의 준모듈러 부등식에서 $2\,r_M(A)$를 빼면 $\rho(X \cup Y) + \rho(X \cap Y) \le \rho(X) + \rho(Y)$이다. 같은 항목의 (4)에 의해 랭크 함수가 $\rho$인 매트로이드가 정확히 하나 있다.

**(2)의 증명.** (i): $\operatorname{cl}_M(B_A) = \operatorname{cl}_M(A)$이므로([[closure-in-a-matroid|매트로이드의 폐포와 플랫]]의 (3)의 (i)) $A \subseteq \operatorname{cl}_M(B_A) \subseteq \operatorname{cl}_M(I \cup B_A)$이다. 따라서 $I \cup A \subseteq \operatorname{cl}_M(I \cup B_A)$이고, 같은 항목의 (1)의 (iv)에 의해 $r_M(I \cup A) = r_M(I \cup B_A)$이다. 그러므로
$$
r_{M/A}(I) = r_M(I \cup B_A) - |B_A|
$$
이다. $I$가 $M/A$에서 독립인 것은 $r_{M/A}(I) = |I|$, 곧 $r_M(I \cup B_A) = |I| + |B_A| = |I \cup B_A|$인 것이고, 이것은 $I \cup B_A$가 $M$에서 독립인 것이다. $A$가 독립이면 $B_A = A$이다.

(ii): $\{e\}$가 독립이므로 (i)에 의해 $I \subseteq E - \{e\}$가 $M/\{e\}$에서 독립인 것은 $I \cup \{e\}$가 $M$에서 독립인 것과 같다. $r(M/\{e\}) = r_M(E) - r_M(\{e\}) = r(M) - 1$이다. 따라서 $I$가 $M/\{e\}$의 기저인 것은 $I \cup \{e\}$가 크기 $r(M)$인 독립집합, 곧 $M$의 기저인 것이다.

**(3)의 증명.** 첫째 식은 정의에서 나온다. $X \subseteq E - (A \cup B)$라 하자. $(M/A)/B$에서 $X$의 랭크는
$$
\begin{aligned}
&r_{M/A}(X \cup B) - r_{M/A}(B) \\
&\quad = r_M(X \cup B \cup A) - r_M(B \cup A)
\end{aligned}
$$
이고, 이것은 $M/(A \cup B)$에서의 랭크이다. $(M/A) - B$와 $(M - B)/A$에서 $X$의 랭크는 (1)의 (i)에 의해 모두 $r_M(X \cup A) - r_M(A)$이다.

$M$의 마이너는 $D = E - F$로 두면 서로소인 $A$, $D$에 대한 $(M - D)/A$이다. $N = (M - D)/A$의 마이너를 $(N - D')/A'$이라 하자. $D'$과 $A'$은 서로소이고 $N$의 바탕 집합의 부분집합이다. 세 식에 의해
$$
\begin{aligned}
&(N - D')/A' \\
&\quad = \bigl(((M - D) - D')/A\bigr)/A' \\
&\quad = \bigl(M - (D \cup D')\bigr)/(A \cup A')
\end{aligned}
$$
이므로 이것은 $M$의 마이너이다.

**(4)의 증명.** $X \subseteq E - A$라 하자. [[dual-matroid|쌍대 매트로이드]]의 (3)을 $M - A$에 쓰면
$$
\begin{aligned}
&r_{(M-A)^{*}}(X) = |X| \\
&\quad - r_M(E - A) \\
&\quad + r_M\bigl((E - A) - X\bigr)
\end{aligned}
$$
이다. 또 $|X \cup A| = |X| + |A|$이므로
$$
\begin{aligned}
&r_{M^{*}/A}(X) \\
&\quad = r_{M^{*}}(X \cup A) - r_{M^{*}}(A) \\
&\quad = |X| + r_M\bigl(E - (X \cup A)\bigr) \\
&\qquad - r_M(E - A)
\end{aligned}
$$
이다. $E - (X \cup A) = (E - A) - X$이므로 두 값은 같고 첫째 식이 성립한다. 첫째 식을 $M^{*}$에 쓰면 $(M^{*} - A)^{*} = (M^{*})^{*}/A = M/A$이다([[dual-matroid|쌍대 매트로이드]]의 (2)). 양쪽의 쌍대를 잡으면 $M^{*} - A = (M/A)^{*}$이다.

**(5)의 증명.** (i): $e$가 고리이면 $e \in \operatorname{cl}_M(\emptyset) \subseteq \operatorname{cl}_M(X)$이다([[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (1)). $e$가 쌍대고리이고 $X \subseteq E - \{e\}$라 하자. $J \subseteq X$이고 $|J| = r_M(X)$인 독립집합 $J$를 잡으면 $J \cup \{e\}$가 독립이므로(같은 항목의 (2)) $r_M(X \cup \{e\}) \ge r_M(X) + 1$이고, 거꾸로의 부등식은 랭크의 성질이다.

(ii): $M/\{e\} = M - \{e\}$인 것은 모든 $X \subseteq E - \{e\}$에서
$$
r_M(X \cup \{e\}) - r_M(\{e\}) = r_M(X)
$$
인 것이다. $e$가 고리이면 $r_M(\{e\}) = 0$이고, 쌍대고리이면 (i)에 $X = \emptyset$을 넣어 $r_M(\{e\}) = 1$이므로, 어느 경우에나 (i)에 의해 식이 성립한다. 거꾸로 식이 성립한다고 하고 $X = E - \{e\}$로 두면 $r_M(E) - r_M(\{e\}) = r_M(E - \{e\})$이다. $r_M(\{e\}) = 0$이면 $e$는 고리이고, $r_M(\{e\}) = 1$이면 $r_M(E - \{e\}) = r_M(E) - 1$이므로 $e$는 쌍대고리이다.

**(6)의 증명.** $e \in E - A$라 하자. $r_{M/A}(X \cup \{e\}) = r_{M/A}(X)$인 것은 $r_M(X \cup A \cup \{e\}) = r_M(X \cup A)$인 것과 같으므로 첫째 식이 성립한다. $A \subseteq \operatorname{cl}_M(X \cup A)$이므로 $\operatorname{cl}_{M/A}(X) = X$인 것은 $\operatorname{cl}_M(X \cup A) = X \cup A$인 것과 같다. 곧 $X$가 $M/A$의 플랫인 것은 $F = X \cup A$가 $M$의 플랫인 것이고, 이때 $X = F - A$이다.
:::

## 예시와 반례

:::example[균등 매트로이드의 삭제와 축약]
$U_{2,4}$에서 원소 하나를 삭제하면 나머지 세 원소 위의, 크기 $2$ 이하가 독립인 매트로이드이므로 $U_{2,3}$과 동형입니다. 원소 하나를 축약하면 랭크가 하나 줄어 $U_{1,3}$과 동형입니다. 쌍대로 보면 $U_{2,4}^{*} = U_{2,4}$이고 $U_{2,3}^{*} = U_{1,3}$이므로 (4)와 맞습니다.
:::

:::example[두 묶음에서 하나씩 고르는 매트로이드의 축약]
$E = \{1, 2, 3, 4\}$이고 기저가 $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$인 매트로이드에서 $1$을 축약합시다. $1$을 포함하는 기저에서 $1$을 빼면 $\{3\}$, $\{4\}$이므로 $M/\{1\}$의 기저는 이 둘입니다. $2$는 고리가 됩니다. $1$과 평행했으므로 $1$을 이미 고른 뒤에는 보탤 것이 없기 때문입니다. $M - \{1\}$의 기저는 $\{2, 3\}$, $\{2, 4\}$이고 거기서 $2$는 쌍대고리입니다.
:::

:::counterexample[(2)에서 $A$ 안의 독립집합은 가장 큰 것이어야 한다]
$U_{1,2}$에서 $A = \{1\}$이고, $A$의 부분집합인 독립집합으로 $\{1\}$ 대신 $\emptyset$을 잡아 봅시다. $I = \{2\}$이면 $I \cup \emptyset$은 $U_{1,2}$에서 독립이지만, $r_{M/A}(I) = r_M(\{1, 2\}) - r_M(\{1\}) = 0$이므로 $I$는 $M/A$에서 종속입니다.
:::

## 확인 질문

:::check[$M/E$와 $M - E$는 무엇인가?]
둘 다 바탕 집합이 $\emptyset$인 매트로이드이고 독립집합은 $\emptyset$ 하나입니다. $M/\emptyset$과 $M - \emptyset$은 $M$ 자신입니다.
:::

:::check[$e$를 축약하면 랭크가 늘 하나 줄어드는가?]
$e$가 고리가 아니면 그렇습니다. $e$가 고리이면 $r_M(\{e\}) = 0$이므로 $r(M/\{e\}) = r(M)$입니다. 이때 축약은 삭제와 같습니다.
:::
