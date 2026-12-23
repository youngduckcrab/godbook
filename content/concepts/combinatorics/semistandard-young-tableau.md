---
title: 준표준 영 타블로와 코스트카 수
title_en: Semistandard Young tableau and Kostka numbers
aliases: [준표준 타블로, 준표준 영 타블로, 코스트카 수, 타블로의 내용, 가로 띠, semistandard Young tableau, column-strict tableau, Kostka number, content of a tableau, horizontal strip]
kind: definition
field: combinatorics
msc: ["05E10", "05A15"]
level: undergrad
summary: 같은 글자를 여러 번 써도 되고 행에서는 작아지지 않으며 열에서는 커지는 타블로가 준표준 타블로이고, 글자마다 쓰인 횟수를 정했을 때의 개수가 코스트카 수이다. 코스트카 수가 0 이 아니면 모양이 내용을 지배한다는 것과, 마지막 글자가 놓인 가로 띠를 떼는 점화식을 증명한다.
requires: [natural-numbers-are-infinite, integer-partition, young-diagram, dominance-order, standard-young-tableau, function, function-composition, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, prime-number, well-ordering-principle]
sources:
  - ref: grinberg-reiner-hopf-algebras-in-combinatorics
    loc: "2.2. Other Bases, Definition 2.2.1 의 식 (2.2.4) (p.44), Proposition 2.2.10 의 증명 (pp.47–48), Exercise 2.2.13 (p.49); 2.7. The Pieri and Assaf-McNamara skew Pieri rule, Exercise 2.7.5 (a) (p.74)"
    checked: original
    note: "출처는 이 타블로를 'column-strict tableau' 라 하고 'semistandard tableaux' 라고도 부른다고 적는다(p.44). 내용(content)은 글자마다 쓰인 횟수의 무한한 열이다. (3)과 (4)는 Proposition 2.2.10 의 증명 안에 있다. (5)의 (i)에서 가로 띠를 부등식으로 알아보는 것은 Exercise 2.7.5 (a)이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "6. Pieri’s rule (p.6); 7. Schur to Complete and Elementary via Tableaux, Definition 7.3 (p.9), Exercise 7.4, Example 7.5, Definition 7.6, Exercise 7.7, Definition 7.8 (p.10); 8. Triangularity of Kostka Numbers, 식 (5) (p.11), Theorem 8.3 (pp.11–12)"
    checked: original
    note: "출처는 내용을 'type' 이라 하고 코스트카 수를 두 분할에 대하여 정의한다. 이 항목은 둘째 자리에 0 이 들어 있는 합성열도 허락한다. (3)의 증명은 출처 p.11 의 식 (5)까지의 논증과 같은 길이다. (5)의 (ii)를 되풀이한 것이 Exercise 7.4 의 가로 띠의 사슬이고, (4)의 등식은 Exercise 7.7 이다. (1)의 K_{λ,(1ⁿ)} = f^λ 은 출처가 f^λ 을 정의하는 식이다(Definition 7.8). Theorem 8.3 은 두 분할 사이에서는 (3)의 역도 성립한다는 것이다. 반례 '합성열 $(1, 3)$을 지배하지만 코스트카 수가 $0$인 $(2, 2)$'의 둘째 자리는 분할이 아닌 합성열이므로 어긋나지 않는다. Example 7.5 는 모양이 (3, 2) 이고 내용이 (2, 2, 1) 인 타블로 둘을 분할의 사슬과 함께 적는다. 예시 '모양이 $(4, 2)$이고 내용이 $(2, 2, 2)$인 준표준 타블로 셋'과 같은 발상이다."
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.1. Definitions and examples, Definition 5.2.1 (pp.264–265); 5.2.2. First properties, Propositions 5.2.5 (p.267), 5.2.7 (p.269)"
    checked: original
    note: "출처의 준표준 타블로의 정의는 이 항목과 같다. 떨어진 칸의 부등식 (2)의 (i)은 Proposition 5.2.5 이다. Proposition 5.2.7 은 행과 열이 순증가인지를 이웃한 칸만 견주어 알아보는 것이다. 출처의 표준 타블로는 글자가 1, …, n 인 것에만 쓰는 말이다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.14 Induced representations for Sn, Proposition 4.44, Definition 4.45 (p.60)"
    checked: original
    note: "출처는 코스트카 수를 유도 표현을 기약 표현으로 분해할 때 나오는 개수로 정의한다. 타블로로 정의하지 않는다. 이 항목의 정의와 같은 수라는 것은 이 항목이 말하지 않는다."
  - ref: mathlib4-young-tableaux
    loc: "SemistandardTableau.lean:54 (SemistandardYoungTableau), 106 (row_weak), 110 (col_strict), 131 (highestWeight)"
    checked: original
    note: "형식 증명은 0 이상인 정수를 글자로 쓰고 행과 열을 0 부터 센다. highestWeight 는 i행의 모든 칸에 i 를 적은 타블로이고, (4)의 타블로에 해당한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
수의 분할 $\lambda$와 합성열은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$와 떼어 낼 수 있는 칸 $c$, $\lambda - c$는 [[young-diagram|영 그림과 켤레 분할]], $\trianglerighteq$는 [[dominance-order|지배 순서]], 글자의 집합이 $A$인 표준 타블로와 $f^\lambda$는 [[standard-young-tableau|표준 영 타블로와 그 개수]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). 합 $\sum$은 정수의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이고, $\lambda$는 $n$($n \ge 0$)의 분할이다.

**준표준 타블로.** 함수 $T : [\lambda] \to \mathbb{N}$이 모양이 $\lambda$인 **준표준 타블로**(semistandard Young tableau)인 것은 정확히 다음 둘이 성립할 때이다.

- $(i, j), (i, j + 1) \in [\lambda]$이면 $T(i, j) \le T(i, j + 1)$이다.
- $(i, j), (i + 1, j) \in [\lambda]$이면 $T(i, j) < T(i + 1, j)$이다.

$T(i, j)$를 칸 $(i, j)$에 있는 글자라 한다. 글자는 자연수이고, 같은 글자가 여러 번 나와도 된다.

**내용과 코스트카 수.** $\alpha = (\alpha_1, \dots, \alpha_r)$가 $n$의 합성열이라 하자. $T$의 글자가 모두 $\{1, \dots, r\}$에 속하고 모든 $k \in \{1, \dots, r\}$에서 $T(c) = k$인 칸 $c$가 $\alpha_k$개이면 $T$의 **내용**(content)이 $\alpha$라 한다. 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로의 개수를 **코스트카 수**(Kostka number) $K_{\lambda, \alpha}$라 한다. $\{1, \dots, r\}$에 값을 갖는 함수는 유한 개이므로 이 개수는 $0$ 이상인 정수이다.

**가로 띠.** $\nu$가 $[\nu] \subseteq [\lambda]$인 수의 분할이고 $[\lambda] - [\nu]$의 서로 다른 두 칸이 같은 열에 있는 일이 없으면, $[\lambda] - [\nu]$를 크기가 $|\lambda| - |\nu|$인 **가로 띠**(horizontal strip)라 한다. 빈 집합도 크기가 $0$인 가로 띠이다($\nu = \lambda$).

다음이 성립한다. $T$는 모양이 $\lambda$인 준표준 타블로이다.

1. (표준 타블로와의 관계) $T$가 단사인 것은 정확히 $T$가 글자의 집합이 $T([\lambda])$인 표준 $\lambda$-타블로일 때이다. $K_{\lambda, (1^n)} = f^\lambda$이다.
2. (글자의 자리)
   - (i) $(i, j), (i', j') \in [\lambda]$이고 $i \le i'$, $j \le j'$이면 $T(i, j) \le T(i', j')$이다. 여기에 $i < i'$이기까지 하면 $T(i, j) < T(i', j')$이다.
   - (ii) 모든 칸 $(i, j)$에서 $T(i, j) \ge i$이다.
   - (iii) 글자가 같은 서로 다른 두 칸은 서로 다른 열에 있다.
   - (iv) $0$ 이상인 정수 $k$마다 $\{c \in [\lambda] : T(c) \le k\}$는 어떤 수의 분할의 영 그림이고, $T$를 거기로 제한한 것은 준표준 타블로이다.
3. (지배) $\alpha = (\alpha_1, \dots, \alpha_r)$가 $n$의 합성열이고 $K_{\lambda, \alpha} \ne 0$이면 $\lambda \trianglerighteq \alpha$이고 $\ell(\lambda) \le r$이다. 특히 $\ell(\lambda) > r$이면 $K_{\lambda, \alpha} = 0$이다.
4. (모양과 내용이 같을 때, 한 행일 때) $\mu$가 $n$의 분할이면 $K_{\mu, \mu} = 1$이고, 모양과 내용이 모두 $\mu$인 준표준 타블로는 모든 칸 $(i, j)$에서 $T(i, j) = i$인 것 하나이다. $n \ge 1$이고 $\alpha$가 $n$의 합성열이면 $K_{(n), \alpha} = 1$이다.
5. (마지막 글자의 가로 띠)
   - (i) 수의 분할 $\nu$에 대하여, $[\nu] \subseteq [\lambda]$이고 $[\lambda] - [\nu]$가 가로 띠인 것은 정확히 모든 자연수 $i$에서 $\lambda_{i+1} \le \nu_i \le \lambda_i$일 때이다.
   - (ii) $\alpha = (\alpha_1, \dots, \alpha_r)$가 $n$의 합성열이고 $r \ge 1$이라 하자. $\beta = (\alpha_1, \dots, \alpha_{r-1})$, $m = \alpha_r$라 하고, $\lambda_{i+1} \le \nu_i \le \lambda_i$가 모든 자연수 $i$에서 성립하는 $n - m$의 분할 $\nu$ 전체의 집합을 $\mathcal{H}$라 하면
     $$
     K_{\lambda, \alpha} = \sum_{\nu \in \mathcal{H}} K_{\nu, \beta}
     $$
     이다. 더 자세히, 모양이 $\lambda$이고 내용이 $\alpha$인 준표준 타블로 $T$에 $r$보다 작은 글자의 칸으로 $T$를 제한한 것을 대응시키면, 모양이 $\mathcal{H}$의 원소이고 내용이 $\beta$인 준표준 타블로 전체의 집합으로 가는 전단사이다.
   - (iii) (ii)에서 $m = 0$이면 $\mathcal{H} = \{\lambda\}$이고 $K_{\lambda, \alpha} = K_{\lambda, \beta}$이다. $m = 1$이면 $\mathcal{H}$는 떼어 낼 수 있는 칸 $c$로 얻는 $\lambda - c$ 전체의 집합이다.
6. ($0$인 항) $n$의 합성열 $\alpha$에서 $0$인 항을 모두 빼고 나머지를 차례대로 적은 합성열이 $\alpha^{\circ}$이면 $K_{\lambda, \alpha} = K_{\lambda, \alpha^{\circ}}$이다. 따라서 합성열의 아무 자리에 $0$을 넣거나 빼도 코스트카 수는 같다.
7. (행마다 센 개수) $i$행에 있는 글자 $k$의 개수를 $a_{i,k}$라 하면, $T(i, j)$는 $a_{i,1} + a_{i,2} + \cdots + a_{i,k} \ge j$인 가장 작은 자연수 $k$이다. 따라서 모양이 $\lambda$인 두 준표준 타블로의 $a_{i,k}$가 모든 자연수 $i$, $k$에서 같으면 두 타블로는 같다.
8. (글자를 순서대로 바꾸기) $B \subseteq \mathbb{N}$이 $T$의 글자를 모두 포함하고, $\varphi : B \to \mathbb{N}$이 $p < q$이면 $\varphi(p) < \varphi(q)$인 함수이면 $\varphi \circ T$도 모양이 $\lambda$인 준표준 타블로이다.
9. (작은 값) $n = 3$과 $n = 4$에서 분할 $\mu$에 대한 $K_{\lambda, \mu}$는 다음과 같다. 행이 $\lambda$, 열이 $\mu$이고, $n = 4$의 표는 둘로 나누어 적었다.
   $$
   \begin{array}{l|ccc}
   & (3) & (2, 1) & (1^3) \\ \hline
   (3) & 1 & 1 & 1 \\
   (2, 1) & 0 & 1 & 2 \\
   (1^3) & 0 & 0 & 1
   \end{array}
   $$
   $$
   \begin{array}{l|ccc}
   & (4) & (3, 1) & (2^2) \\ \hline
   (4) & 1 & 1 & 1 \\
   (3, 1) & 0 & 1 & 1 \\
   (2^2) & 0 & 0 & 1 \\
   (2, 1^2) & 0 & 0 & 0 \\
   (1^4) & 0 & 0 & 0
   \end{array}
   $$
   $$
   \begin{array}{l|cc}
   & (2, 1^2) & (1^4) \\ \hline
   (4) & 1 & 1 \\
   (3, 1) & 2 & 3 \\
   (2^2) & 1 & 2 \\
   (2, 1^2) & 1 & 3 \\
   (1^4) & 0 & 1
   \end{array}
   $$

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Integer partitions $\lambda$ and weak compositions, the Young diagram $[\lambda]$ with removable cells $c$ and $\lambda - c$, the dominance order $\trianglerighteq$, and standard tableaux with set of entries $A$ together with $f^\lambda$ are as in their entries. $\mathbb{N}$ is the set of positive integers. Sums $\sum$ are sums of integers over finite sets, and $\lambda$ is a partition of $n$ ($n \ge 0$).

**Semistandard tableaux.** A function $T : [\lambda] \to \mathbb{N}$ is a **semistandard Young tableau** of shape $\lambda$ exactly when the following two conditions hold.

- If $(i, j), (i, j + 1) \in [\lambda]$, then $T(i, j) \le T(i, j + 1)$.
- If $(i, j), (i + 1, j) \in [\lambda]$, then $T(i, j) < T(i + 1, j)$.

We call $T(i, j)$ the entry in the cell $(i, j)$. Entries are natural numbers, and the same entry may occur several times.

**Content and Kostka numbers.** Let $\alpha = (\alpha_1, \dots, \alpha_r)$ be a weak composition of $n$. If all entries of $T$ belong to $\{1, \dots, r\}$ and for every $k \in \{1, \dots, r\}$ there are $\alpha_k$ cells $c$ with $T(c) = k$, we say that $T$ has **content** $\alpha$. The number of semistandard tableaux of shape $\lambda$ and content $\alpha$ is called the **Kostka number** $K_{\lambda, \alpha}$. Since there are finitely many functions with values in $\{1, \dots, r\}$, this number is an integer $\ge 0$.

**Horizontal strips.** If $\nu$ is an integer partition with $[\nu] \subseteq [\lambda]$ and no two distinct cells of $[\lambda] - [\nu]$ are in the same column, then $[\lambda] - [\nu]$ is called a **horizontal strip** of size $|\lambda| - |\nu|$. The empty set is also a horizontal strip, of size $0$ ($\nu = \lambda$).

The following hold, where $T$ is a semistandard tableau of shape $\lambda$.

1. (Relation to standard tableaux) $T$ is injective exactly when $T$ is a standard $\lambda$-tableau with set of entries $T([\lambda])$. We have $K_{\lambda, (1^n)} = f^\lambda$.
2. (Places of entries)
   - (i) If $(i, j), (i', j') \in [\lambda]$ with $i \le i'$ and $j \le j'$, then $T(i, j) \le T(i', j')$. If moreover $i < i'$, then $T(i, j) < T(i', j')$.
   - (ii) $T(i, j) \ge i$ for every cell $(i, j)$.
   - (iii) Two distinct cells with the same entry are in different columns.
   - (iv) For every integer $k \ge 0$, the set $\{c \in [\lambda] : T(c) \le k\}$ is the Young diagram of some integer partition, and the restriction of $T$ to it is a semistandard tableau.
3. (Dominance) If $\alpha = (\alpha_1, \dots, \alpha_r)$ is a weak composition of $n$ and $K_{\lambda, \alpha} \ne 0$, then $\lambda \trianglerighteq \alpha$ and $\ell(\lambda) \le r$. In particular $K_{\lambda, \alpha} = 0$ if $\ell(\lambda) > r$.
4. (Equal shape and content; one row) If $\mu$ is a partition of $n$, then $K_{\mu, \mu} = 1$, and the only semistandard tableau whose shape and content are both $\mu$ is the one with $T(i, j) = i$ in every cell $(i, j)$. If $n \ge 1$ and $\alpha$ is a weak composition of $n$, then $K_{(n), \alpha} = 1$.
5. (The horizontal strip of the last entry)
   - (i) For an integer partition $\nu$, we have $[\nu] \subseteq [\lambda]$ with $[\lambda] - [\nu]$ a horizontal strip exactly when $\lambda_{i+1} \le \nu_i \le \lambda_i$ for every natural number $i$.
   - (ii) Let $\alpha = (\alpha_1, \dots, \alpha_r)$ be a weak composition of $n$ with $r \ge 1$. Put $\beta = (\alpha_1, \dots, \alpha_{r-1})$ and $m = \alpha_r$, and let $\mathcal{H}$ be the set of all partitions $\nu$ of $n - m$ such that $\lambda_{i+1} \le \nu_i \le \lambda_i$ for every natural number $i$. Then
     $$
     K_{\lambda, \alpha} = \sum_{\nu \in \mathcal{H}} K_{\nu, \beta} .
     $$
     More precisely, sending a semistandard tableau $T$ of shape $\lambda$ and content $\alpha$ to the restriction of $T$ to the cells with entries less than $r$ is a bijection onto the set of all semistandard tableaux whose shape is an element of $\mathcal{H}$ and whose content is $\beta$.
   - (iii) In (ii), if $m = 0$ then $\mathcal{H} = \{\lambda\}$ and $K_{\lambda, \alpha} = K_{\lambda, \beta}$. If $m = 1$, then $\mathcal{H}$ is the set of all $\lambda - c$ for removable cells $c$.
6. (Terms equal to $0$) If $\alpha^{\circ}$ is the weak composition obtained from a weak composition $\alpha$ of $n$ by deleting all terms equal to $0$ and keeping the others in order, then $K_{\lambda, \alpha} = K_{\lambda, \alpha^{\circ}}$. Hence inserting or deleting zeros anywhere in a weak composition does not change the Kostka number.
7. (Counting in each row) If $a_{i,k}$ is the number of entries $k$ in row $i$, then $T(i, j)$ is the smallest natural number $k$ with $a_{i,1} + a_{i,2} + \cdots + a_{i,k} \ge j$. Hence, if two semistandard tableaux of shape $\lambda$ have the same $a_{i,k}$ for all natural numbers $i$, $k$, then they are equal.
8. (Order-preserving change of entries) If $B \subseteq \mathbb{N}$ contains all entries of $T$ and $\varphi : B \to \mathbb{N}$ is a function with $\varphi(p) < \varphi(q)$ whenever $p < q$, then $\varphi \circ T$ is again a semistandard tableau of shape $\lambda$.
9. (Small values) For $n = 3$ and $n = 4$ the numbers $K_{\lambda, \mu}$ for partitions $\mu$ are as follows; rows are $\lambda$, columns are $\mu$, and the table for $n = 4$ is split into two.
   $$
   \begin{array}{l|ccc}
   & (3) & (2, 1) & (1^3) \\ \hline
   (3) & 1 & 1 & 1 \\
   (2, 1) & 0 & 1 & 2 \\
   (1^3) & 0 & 0 & 1
   \end{array}
   $$
   $$
   \begin{array}{l|ccc}
   & (4) & (3, 1) & (2^2) \\ \hline
   (4) & 1 & 1 & 1 \\
   (3, 1) & 0 & 1 & 1 \\
   (2^2) & 0 & 0 & 1 \\
   (2, 1^2) & 0 & 0 & 0 \\
   (1^4) & 0 & 0 & 0
   \end{array}
   $$
   $$
   \begin{array}{l|cc}
   & (2, 1^2) & (1^4) \\ \hline
   (4) & 1 & 1 \\
   (3, 1) & 2 & 3 \\
   (2^2) & 1 & 2 \\
   (2, 1^2) & 1 & 3 \\
   (1^4) & 0 & 1
   \end{array}
   $$

In the proof we use, about computations and inequalities for integers, (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

키가 같은 사람이 여럿 있는 단체 사진을 떠올려 봅시다. 한 줄에서는 왼쪽에서 오른쪽으로 키가 작아지지 않게 서고, 뒷줄 사람은 바로 앞 사람보다 반드시 커야 합니다. 키가 같은 사람끼리 옆에 서는 것은 되지만 앞뒤로 서는 것은 안 됩니다. 준표준 타블로의 두 조건이 이렇게 다른 까닭이 여기에 있습니다. 사진과 다른 점은 줄마다 사람 수가 정해져 있고 뒷줄(아래쪽 행)이 앞줄보다 길 수 없다는 것입니다.

같은 글자는 한 열에 많아야 한 번 나옵니다. 그래서 $1$은 첫째 행에만, $1$과 $2$는 처음 두 행에만 놓입니다. $1$부터 $i$까지의 글자가 처음 $i$개의 행에 모두 들어가야 하므로, 그 글자 수가 그 행들의 칸 수를 넘지 못합니다. 이것이 (3)의 지배입니다. 글자가 꼭 맞게 채우면 $i$행이 모두 $i$가 되는 한 가지뿐이고, 그것이 (4)입니다.

(5)는 가장 큰 글자 $r$를 지우는 일입니다. 표준 타블로에서는 칸 하나를 떼었지만, 여기서는 $r$가 놓인 칸을 한꺼번에 뗍니다. 그 칸들은 열마다 많아야 하나이고, 이런 칸들의 집합을 가로 띠라 부릅니다. 한 줄로 이어져 있을 필요는 없습니다. 글자를 큰 것부터 차례로 지우면 준표준 타블로는 모양이 줄어드는 과정으로 바뀝니다. 내용이 $(1^n)$이면 한 번에 한 칸씩 떼는 표준 타블로의 경우입니다.

## 성질의 증명

:::idea
행과 열의 부등식을 이으면 글자의 자리에 관한 (2)가 나온다. $i$행의 글자가 $i$ 이상이라는 것에서 지배가, 가장 큰 글자의 칸이 열마다 많아야 하나라는 것에서 점화식이 나온다.
:::

:::proof
**(2)의 증명.** (i) $[\lambda]$는 왼쪽과 위로 닫혀 있으므로(영 그림과 켤레 분할의 (2)) $j \le s \le j'$인 $(i, s)$와 $i \le p \le i'$인 $(p, j')$은 모두 칸이다. 행을 따라 $T(i, j) \le T(i, j')$이고 열을 따라 $T(i, j') \le T(i', j')$이며, $i < i'$이면 뒤의 부등식은 $<$이다. (ii) $T(1, j) \ge 1$이고 열에서 한 칸 내려갈 때마다 $1$ 이상 커지므로 $T(i, j) \ge i$이다. (iii) 같은 열의 서로 다른 두 칸의 글자는 (i)에 의해 다르다. (iv) (i)에 의해 $T(i', j') \le k$이고 $i \le i'$, $j \le j'$이면 $T(i, j) \le k$이다. 곧 이 집합은 왼쪽과 위로 닫힌 유한집합이므로 영 그림과 켤레 분할의 (2)에 의해 영 그림이고, 이웃한 칸의 부등식은 제한해도 그대로이다.

**(1)의 증명.** $T$가 단사이면 행에서 이웃한 두 글자는 $\le$이고 서로 다르므로 $<$이다. 따라서 $T$는 $T([\lambda])$로의 전단사로서 표준 타블로이다. 거꾸로 표준 타블로는 단사이다. 내용이 $(1^n)$인 준표준 타블로는 $1, \dots, n$이 한 번씩 나오는 것, 곧 단사이고 글자의 집합이 $\{1, \dots, n\}$인 것이다($n = 0$이면 둘 다 빈 함수 하나이다). 이것은 표준 $\lambda$-타블로이고, 표준 $\lambda$-타블로는 모두 이렇다.

**(3)의 증명.** 내용이 $\alpha$인 $T$를 잡는다. $1 \le i \le r$이면 글자가 $i$ 이하인 칸은 $\alpha_1 + \cdots + \alpha_i$개이고, (2)의 (ii)에 의해 모두 처음 $i$개의 행에 있다. 따라서 $\alpha_1 + \cdots + \alpha_i \le \lambda_1 + \cdots + \lambda_i$이다. $\ell(\lambda) \ge 1$이면 $\ell(\lambda) \le T(\ell(\lambda), 1) \le r$이고, $\ell(\lambda) = 0$이면 분명하다. $i > r$이면 $i > \ell(\lambda)$이므로 양쪽이 모두 $n$이다. 그러므로 $\lambda \trianglerighteq \alpha$이다.

**(4)의 증명.** $T(i, j) = i$인 $T$는 준표준이고 내용이 $\mu$이다. 거꾸로 모양과 내용이 모두 $\mu$인 $T$를 잡자. $0 \le i \le \ell(\mu)$이면 글자가 $i$ 이하인 칸은 $\mu_1 + \cdots + \mu_i$개이고 처음 $i$개의 행에 있는데, 그 행들의 칸도 $\mu_1 + \cdots + \mu_i$개이다. 따라서 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 두 집합은 같다. $i \ge 1$일 때 $i$와 $i - 1$에서의 이 등식을 견주면 글자가 $i$인 칸은 정확히 $i$행의 칸이다. 모양이 $(n)$이면 글자는 왼쪽부터 작아지지 않게 놓이므로 $1$을 $\alpha_1$개, $2$를 $\alpha_2$개, …로 적은 것 하나뿐이고, 그것은 준표준이다.

**(5)의 증명.** (i) $[\nu] \subseteq [\lambda]$이고 $[\lambda] - [\nu]$가 가로 띠라 하자. 영 그림과 켤레 분할의 (7)에 의해 $\nu_i \le \lambda_i$이다. 어떤 $i$에서 $\nu_i < \lambda_{i+1}$이면 $j = \nu_i + 1$에 대하여 $j \le \lambda_{i+1} \le \lambda_i$이고 $\nu_{i+1} \le \nu_i < j$이므로, 같은 열의 두 칸 $(i, j)$, $(i + 1, j)$가 모두 $[\lambda] - [\nu]$에 속하게 되어 어긋난다. 거꾸로 부등식이 성립하면 $[\nu] \subseteq [\lambda]$이다. $[\lambda] - [\nu]$에 같은 열의 두 칸 $(i, j)$, $(i', j)$($i < i'$)가 있으면 $j > \nu_i \ge \lambda_{i+1} \ge \lambda_{i'} \ge j$가 되어 어긋난다.

(ii) $T$의 모양이 $\lambda$이고 내용이 $\alpha$라 하자. (2)의 (iv)에 의해 글자가 $r - 1$ 이하인 칸 전체는 어떤 분할 $\nu$의 영 그림이고, $T$를 $[\nu]$로 제한한 $U$는 내용이 $\beta$인 준표준 타블로이다. $|\nu| = n - m$이고 $[\lambda] - [\nu]$는 글자가 $r$인 칸 전체이므로 (2)의 (iii)에 의해 가로 띠이다. (i)에 의해 $\nu \in \mathcal{H}$이다. 거꾸로 $\nu \in \mathcal{H}$이고 $U$가 모양이 $\nu$이고 내용이 $\beta$인 준표준 타블로이면, $[\nu]$ 위에서 $U$와 같고 $[\lambda] - [\nu]$ 위에서 값이 $r$인 $T$를 잡는다. $U$의 글자는 모두 $r$보다 작다. 이웃한 두 칸 가운데 오른쪽이나 아래쪽 칸이 $[\nu]$에 있으면 다른 칸도 $[\nu]$에 있으므로 $U$의 부등식이다. 오른쪽 칸의 글자가 $r$이면 행의 부등식은 성립한다. 아래쪽 칸의 글자가 $r$이면 그 칸은 가로 띠에 있으므로 바로 위 칸은 $[\nu]$에 있고 그 글자는 $r$보다 작다. 따라서 $T$는 준표준이고 내용은 $\alpha$이다. 두 대응은 서로 역이다. $U$의 모양 $\nu$로 나누어 세면 등식이 나온다.

(iii) $\nu \in \mathcal{H}$이면 $[\nu] \subseteq [\lambda]$이고 $[\lambda] - [\nu]$의 칸은 $m$개이다. $m = 0$이면 $\nu = \lambda$이고, $\lambda$는 부등식을 만족한다. $m = 1$이면 영 그림과 켤레 분할의 (7)에 의해 $\nu = \lambda - c$이고, 거꾸로 칸 하나로 된 집합은 가로 띠이므로 떼어 낼 수 있는 모든 $c$에서 $\lambda - c \in \mathcal{H}$이다.

**(8)의 증명.** $p \le q$이면 $\varphi(p) \le \varphi(q)$이므로 이웃한 칸의 두 부등식이 모두 지켜진다.

**(6)의 증명.** $\alpha_k \ge 1$인 $k$ 전체의 집합을 $B$, $s = |B|$라 하고, 표준 영 타블로와 그 개수의 (8)에 의해 있는, 순서를 지키는 전단사 $\varepsilon : \{1, \dots, s\} \to B$를 잡는다. $\alpha^{\circ}$의 $a$번째 항은 $\alpha_{\varepsilon(a)}$이다. 내용이 $\alpha$인 준표준 타블로의 글자는 모두 $B$에 속하므로, (8)에 의해 $T$에 $\varepsilon^{-1} \circ T$를 대응시키는 것과 $U$에 $\varepsilon \circ U$를 대응시키는 것은 내용이 $\alpha$인 것과 $\alpha^{\circ}$인 것 사이의 서로 역인 대응이다. $0$을 넣거나 뺀 두 합성열은 $0$을 모두 뺀 것이 같으므로 둘째 문장이 나온다.

**(7)의 증명.** $i$행의 글자는 왼쪽부터 작아지지 않으므로, $k \ge 1$일 때 글자가 $k$ 이하인 $i$행의 칸은 왼쪽부터 $a_{i,1} + \cdots + a_{i,k}$개이다. 따라서 $T(i, j) \le k$인 것은 정확히 $j \le a_{i,1} + \cdots + a_{i,k}$일 때이고, $T(i, j)$는 이 조건을 만족하는 가장 작은 $k$이다.

**(9)의 증명.** (3)과 지배 순서의 (4)에 의해 대각선 아래는 모두 $0$이고, (4)에 의해 대각선과 첫째 행은 모두 $1$이다. (1)에 의해 마지막 열은 $f^\lambda$이고 표준 영 타블로와 그 개수의 (6)에 있다. 남은 것은 $n = 4$에서 $\mu = (2, 2)$와 $\mu = (2, 1, 1)$의 열이다.

$\mu = (2, 2)$이면 $\beta = (2)$이고, (3)에 의해 $K_{\nu, (2)} \ne 0$인 $2$의 분할은 $\nu = (2)$뿐이며 그 값은 $1$이다. 따라서 $K_{\lambda, (2, 2)}$는 $\lambda_2 \le 2 \le \lambda_1$이고 $\lambda_3 \le 0$이면 $1$, 아니면 $0$이다. $(3, 1)$에서 $1$이다. $\mu = (2, 1, 1)$이면 $K_{\lambda, \mu} = \sum_c K_{\lambda - c, (2, 1)}$이고, 첫째 표에 의해 $K_{(3), (2, 1)} = K_{(2, 1), (2, 1)} = 1$이다. $(3, 1)$에서는 $\lambda - c$가 $(2, 1)$과 $(3)$이므로 $2$이고, $(2^2)$에서는 $(2, 1)$ 하나이므로 $1$이다. $\square$
:::

## 예시와 반례

:::example[모양이 $(4, 2)$이고 내용이 $(2, 2, 2)$인 준표준 타블로 셋]
$1$ 두 개는 첫째 행의 처음 두 칸에 놓입니다. $2$를 둘째 행에 $0$개, $1$개, $2$개 놓는 것에 따라 하나씩 나옵니다.
$$
\begin{array}{cccc} 1 & 1 & 2 & 2 \\ 3 & 3 \end{array}
\qquad
\begin{array}{cccc} 1 & 1 & 2 & 3 \\ 2 & 3 \end{array}
$$
$$
\begin{array}{cccc} 1 & 1 & 3 & 3 \\ 2 & 2 \end{array}
$$
따라서 $K_{(4, 2), (2, 2, 2)} = 3$입니다. $3$을 지우고 남는 모양은 차례로 $(4)$, $(3, 1)$, $(2, 2)$이고, 어느 것이나 $\lambda_2 = 2 \le \nu_1 \le 4$이고 $0 \le \nu_2 \le 2$입니다.
:::

:::example[내용에 $0$이 있는 $(2, 0, 1)$]
모양이 $(2, 1)$이고 내용이 $(2, 0, 1)$인 준표준 타블로는 첫째 행이 $1$, $1$이고 둘째 행이 $3$인 것 하나입니다. $3$을 $2$로 바꾸면 내용이 $(2, 1)$인 하나가 됩니다. (6)이 말하는 대로 $K_{(2, 1), (2, 0, 1)} = K_{(2, 1), (2, 1)} = 1$입니다. 이때 $r = 3$이고 $\ell(\lambda) = 2$여서 (3)의 부등식 $\ell(\lambda) \le r$은 등호가 아닙니다.
:::

:::counterexample[합성열 $(1, 3)$을 지배하지만 코스트카 수가 $0$인 $(2, 2)$]
(3)의 역은 합성열에서 성립하지 않습니다. $(2, 2) \trianglerighteq (1, 3)$이지만 모양이 $(2, 2)$이고 $1$이 하나, $2$가 셋인 준표준 타블로는 없습니다. $2$가 셋이면 열이 둘뿐이므로 어느 한 열에 $2$가 두 번 놓입니다. 곧 $K_{(2, 2), (1, 3)} = 0$입니다.
:::

## 확인 질문

:::check[$K_{(4, 1), (2, 2, 1)}$을 (5)로 계산하면 얼마인가?]
마지막 글자 $3$이 한 번 나오고, $(4, 1)$에서 칸 하나를 떼면 $(3, 1)$과 $(4)$가 남습니다. 따라서 $K_{(3, 1), (2, 2)} + K_{(4), (2, 2)} = 1 + 1 = 2$입니다.
:::

:::check[모양이 $(1^3)$이고 글자가 $\{1, 2, 3, 4\}$에 속하는 준표준 타블로는 몇 개인가?]
한 열에서 글자가 위에서 아래로 커지므로 네 글자 가운데 셋을 고르면 하나씩 정해집니다. 고르는 방법은 빠지는 글자 하나로 정해지므로 $4$개입니다. 모양이 $(1^5)$이면 글자 네 개로는 한 열을 채울 수 없으므로 하나도 없습니다.
:::
