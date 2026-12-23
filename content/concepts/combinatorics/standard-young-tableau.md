---
title: 표준 영 타블로와 그 개수
title_en: Standard Young tableau
aliases: [영 타블로, 표준 타블로, 표준 영 타블로, 표준 타블로의 개수, 타블로, Young tableau, standard Young tableau, number of standard Young tableaux]
kind: definition
field: combinatorics
msc: ["05E10", "05A15"]
level: undergrad
summary: 영 그림의 칸에 1 부터 n 까지를 한 번씩 적은 것이 타블로이고, 행과 열을 따라 커지면 표준 타블로이다. 표준 타블로의 개수가 가장 큰 글자의 칸을 떼는 점화식을 만족한다는 것, 켤레 분할에서 같다는 것, n 이 5 이하일 때의 값을 증명한다.
requires: [natural-numbers-are-infinite, integer-partition, young-diagram, function, function-composition, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, symmetric-group, order-of-symmetric-group, group-action, factorial, finite-sums-in-a-ring, sum-over-a-finite-set-in-an-abelian-group, mathematical-induction, prime-number, well-ordering-principle]
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.2.1. Definitions and examples, Definition 5.2.1 (pp.264–265), Remark 5.2.2, Example 5.2.3 (p.266); 5.2.2. First properties, Propositions 5.2.5–5.2.7 (pp.267–269); 5.2.3. The hook length formula, Exercises 5.2.1, 5.2.3 (pp.269–271); 5.3.4. The symmetric group acts on tableaux and tabloids, Definition 5.3.9 (p.277), Proposition 5.3.13 (b), (d) (pp.281–283); 5.9.6. The rank of S^λ, Lemma 5.9.17 (p.376)"
    checked: original
    note: "출처의 타블로는 아무 도형(diagram)의 칸에 양의 정수를 적은 것이고, 1 부터 n 까지를 한 번씩 적은 것을 'n-tableau' 라 한다. 이 항목의 λ-타블로는 영 그림의 n-tableau 이다. (1)의 개수 n! 은 p.265 의 말과 Exercise 5.2.1 (a)이고, 글자에 치환을 쓰는 작용 w∘T 는 Definition 5.3.9 이다. (1)의 끝의 σ 가 있고 하나뿐이라는 것은 Proposition 5.3.13 (b), (d)에 해당한다. 떨어진 칸의 부등식 (7)의 (i)은 Proposition 5.2.5 (p.267)와 이어지고, 행과 열마다 이웃한 칸만 견주어도 된다는 것은 Proposition 5.2.7 (p.269)이며 증명은 출처의 부록 A.1 에 있다. Example 5.2.3 은 모양 (2, 2) 와 (3, 2) 의 표준 타블로 둘과 다섯을 모두 늘어놓는다. (6)의 값과 같다. 표준 타블로의 개수 f^λ 의 기호는 Lemma 5.9.17 의 것이다."
  - ref: prasad-introduction-to-schur-polynomials
    loc: "7. Schur to Complete and Elementary via Tableaux, Definition 7.8, Exercises 7.9, 7.10 (p.10)"
    checked: original
    note: "출처는 이 수를 'f-number' 라 하고 내용이 (1ⁿ) 인 준표준 타블로의 개수로 정의한다. (2)의 점화식은 Exercise 7.9 이고, 갈고리 모양 분할의 개수에 관한 Exercise 7.10 은 (5)의 (n − 1, 1) 을 포함한다."
  - ref: ciocan-fontanine-weighted-hook-length
    loc: "Introduction 의 분기 규칙 (p.1), 1. Definitions and notations (p.3)"
    checked: original
    note: "출처는 표준 타블로를 전단사 [λ] → {1, …, n} 으로 정의하고 부등식을 처음부터 (7)의 (i)의 꼴로 적는다. (2)의 점화식을 출처는 'branching rule' 이라 하고 n 이 있는 칸을 떼어 증명한다."
  - ref: etingof-introduction-to-representation-theory
    loc: "4.12 Representations of Sn (p.58)"
    checked: original
    note: "출처는 1, …, n 을 칸에 겹치지 않게 적은 것을 Young tableau 라 한다. 이 항목의 λ-타블로이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 $0$ 이상인 정수이고 $\lambda$는 $n$의 분할이다. 수의 분할은 [[integer-partition|수의 분할과 합성열]], 영 그림 $[\lambda]$, 켤레 분할 $\lambda'$, 떼어 낼 수 있는 칸 $c$와 $\lambda - c$, 칸 $(i, j)$의 행과 열을 맞바꾼 $c^{T}$는 [[young-diagram|영 그림과 켤레 분할]]의 것이다. $\mathbb{N}$은 양의 정수의 집합이다([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]). $S_n$은 [[symmetric-group|대칭군]]이고, 유한집합과 원소의 개수는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 것이다. 합 $\sum$은 정수의 [[sum-over-a-finite-set-in-an-abelian-group|유한집합 위의 합]]이다.

**타블로.** [[injective-surjective-bijective|전단사]] $t : [\lambda] \to \{1, \dots, n\}$을 $\lambda$**-타블로**(Young tableau of shape $\lambda$)라 하고 $\lambda$를 $t$의 **모양**(shape)이라 한다. $t(i, j)$를 칸 $(i, j)$에 있는 **글자**(entry)라 한다. 더 일반적으로 $A$가 원소가 $n$개인 $\mathbb{N}$의 부분집합이면 전단사 $t : [\lambda] \to A$를 글자의 집합이 $A$인 $\lambda$-타블로라 한다. $A$를 밝히지 않으면 $A = \{1, \dots, n\}$이다.

**표준 타블로.** 글자의 집합이 $A$인 $\lambda$-타블로 $t$가 **표준**(standard)인 것은 정확히 다음 둘이 성립할 때이다.

- $(i, j), (i, j + 1) \in [\lambda]$이면 $t(i, j) < t(i, j + 1)$이다.
- $(i, j), (i + 1, j) \in [\lambda]$이면 $t(i, j) < t(i + 1, j)$이다.

글자의 집합이 $\{1, \dots, n\}$인 표준 $\lambda$-타블로의 개수를 $f^\lambda$로 쓴다((1)에 의해 유한 개이다).

다음이 성립한다.

1. (타블로의 개수와 대칭군의 작용) $n \ge 1$이면 $\lambda$-타블로는 $n!$개이다. $\lambda$-타블로 $t$와 $\sigma \in S_n$에 대하여 $\sigma \cdot t = \sigma \circ t$는 $\lambda$-타블로이고, 이것은 $\lambda$-타블로 전체의 집합 위의 $S_n$의 [[group-action|작용]]이다. $t$, $u$가 $\lambda$-타블로이면 $u = \sigma \cdot t$인 $\sigma \in S_n$이 정확히 하나 있고, $\sigma = u \circ t^{-1}$이다.
2. (가장 큰 글자를 떼는 점화식) $n = 0$이면 $\emptyset$-타블로는 빈 함수 하나이고 그것은 표준이므로 $f^\emptyset = 1$이다. $n \ge 1$이라 하자.
   - (i) $t$가 표준 $\lambda$-타블로이고 $t(c) = n$이면, $c$는 $\lambda$에서 떼어 낼 수 있는 칸이고 $t$를 $[\lambda - c]$로 제한한 것은 표준 $(\lambda - c)$-타블로이다.
   - (ii) $c$가 $\lambda$에서 떼어 낼 수 있는 칸이면, (i)의 제한은 $t(c) = n$인 표준 $\lambda$-타블로 $t$ 전체의 집합에서 표준 $(\lambda - c)$-타블로 전체의 집합으로 가는 전단사이다.
   - (iii) $f^\lambda = \sum_{c} f^{\lambda - c}$이다. 합은 $\lambda$에서 떼어 낼 수 있는 칸 $c$ 전체에 걸친다.
3. (늘 있다) $f^\lambda \ge 1$이다.
4. (켤레) $f^{\lambda'} = f^\lambda$이다. $t$에 $u(c^{T}) = t(c)$인 $u$를 대응시키는 것은 표준 $\lambda$-타블로에서 표준 $\lambda'$-타블로로 가는 전단사이다.
5. (한 행, 한 열, 둘째 행에 한 칸) $n \ge 1$이면 $f^{(n)} = f^{(1^n)} = 1$이고, $n \ge 2$이면 $f^{(n-1, 1)} = n - 1$이다.
6. (작은 값) $n \le 5$일 때 $f^\lambda$는 다음과 같다. 분할은 수의 분할과 합성열의 (6)의 차례로 적었다.
   - $n = 0$: $f^\emptyset = 1$이다.
   - $n = 1$: $f^{(1)} = 1$이다.
   - $n = 2$: $f^{(2)}$, $f^{(1^2)}$은 $1$, $1$이다.
   - $n = 3$: $f^{(3)}$, $f^{(2, 1)}$, $f^{(1^3)}$은 $1$, $2$, $1$이다.
   - $n = 4$: $f^{(4)}$, $f^{(3, 1)}$, $f^{(2^2)}$, $f^{(2, 1^2)}$, $f^{(1^4)}$는 $1$, $3$, $2$, $3$, $1$이다.
   - $n = 5$: $f^{(5)}$, $f^{(4, 1)}$, $f^{(3, 2)}$, $f^{(3, 1^2)}$, $f^{(2^2, 1)}$, $f^{(2, 1^3)}$, $f^{(1^5)}$는 $1$, $4$, $5$, $6$, $5$, $4$, $1$이다.
7. (떨어진 칸과 작은 글자들의 칸) $t$가 글자의 집합이 $A$인 표준 $\lambda$-타블로라 하자.
   - (i) $(i, j)$와 $(i', j')$이 $[\lambda]$의 서로 다른 칸이고 $i \le i'$, $j \le j'$이면 $t(i, j) < t(i', j')$이다.
   - (ii) $0$ 이상인 정수 $k$마다 $\{c \in [\lambda] : t(c) \le k\}$는 어떤 수의 분할의 영 그림이다. $A = \{1, \dots, n\}$이고 $k \le n$이면 그것은 $k$의 분할이다.
8. (글자를 순서대로 바꾸기) $A \subseteq \mathbb{N}$이고 $|A| = n$이면, $p < q$일 때 $\varepsilon(p) < \varepsilon(q)$인 전단사 $\varepsilon : \{1, \dots, n\} \to A$가 정확히 하나 있다. $t$에 $\varepsilon \circ t$를 대응시키는 것은 표준 $\lambda$-타블로에서 글자의 집합이 $A$인 표준 $\lambda$-타블로로 가는 전단사이다. 특히 글자의 집합이 $A$인 표준 $\lambda$-타블로는 $f^\lambda$개이다.

증명에서 정수의 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be an integer $\ge 0$ and let $\lambda$ be a partition of $n$. Partitions, the Young diagram $[\lambda]$, the conjugate partition $\lambda'$, removable cells $c$ with $\lambda - c$, and the cell $c^{T}$ obtained from $c$ by exchanging row and column are as in the entries on integer partitions and Young diagrams. $\mathbb{N}$ is the set of positive integers, $S_n$ is the symmetric group, and finite sets and numbers of elements are as in their entries. Sums $\sum$ are sums of integers over finite sets.

**Tableaux.** A bijection $t : [\lambda] \to \{1, \dots, n\}$ is called a **$\lambda$-tableau** (Young tableau of shape $\lambda$), and $\lambda$ is called the **shape** of $t$. We call $t(i, j)$ the **entry** in the cell $(i, j)$. More generally, if $A$ is a subset of $\mathbb{N}$ with $n$ elements, a bijection $t : [\lambda] \to A$ is called a $\lambda$-tableau with set of entries $A$. If $A$ is not mentioned, then $A = \{1, \dots, n\}$.

**Standard tableaux.** A $\lambda$-tableau $t$ with set of entries $A$ is **standard** exactly when the following two conditions hold.

- If $(i, j), (i, j + 1) \in [\lambda]$, then $t(i, j) < t(i, j + 1)$.
- If $(i, j), (i + 1, j) \in [\lambda]$, then $t(i, j) < t(i + 1, j)$.

The number of standard $\lambda$-tableaux with set of entries $\{1, \dots, n\}$ is written $f^\lambda$ (it is finite by (1)).

The following hold.

1. (Number of tableaux and the action of the symmetric group) If $n \ge 1$, there are $n!$ $\lambda$-tableaux. For a $\lambda$-tableau $t$ and $\sigma \in S_n$, $\sigma \cdot t = \sigma \circ t$ is a $\lambda$-tableau, and this is an action of $S_n$ on the set of all $\lambda$-tableaux. If $t$, $u$ are $\lambda$-tableaux, there is exactly one $\sigma \in S_n$ with $u = \sigma \cdot t$, namely $\sigma = u \circ t^{-1}$.
2. (Recursion removing the largest entry) If $n = 0$, the only $\emptyset$-tableau is the empty function, and it is standard, so $f^\emptyset = 1$. Let $n \ge 1$.
   - (i) If $t$ is a standard $\lambda$-tableau and $t(c) = n$, then $c$ is a removable cell of $\lambda$, and the restriction of $t$ to $[\lambda - c]$ is a standard $(\lambda - c)$-tableau.
   - (ii) If $c$ is a removable cell of $\lambda$, the restriction in (i) is a bijection from the set of standard $\lambda$-tableaux $t$ with $t(c) = n$ to the set of standard $(\lambda - c)$-tableaux.
   - (iii) $f^\lambda = \sum_{c} f^{\lambda - c}$, where the sum runs over all removable cells $c$ of $\lambda$.
3. (There is always one) $f^\lambda \ge 1$.
4. (Conjugation) $f^{\lambda'} = f^\lambda$. Sending $t$ to the $u$ with $u(c^{T}) = t(c)$ is a bijection from the standard $\lambda$-tableaux to the standard $\lambda'$-tableaux.
5. (One row, one column, one cell in the second row) If $n \ge 1$, then $f^{(n)} = f^{(1^n)} = 1$; if $n \ge 2$, then $f^{(n-1, 1)} = n - 1$.
6. (Small values) For $n \le 5$ the numbers $f^\lambda$ are as follows, with the partitions in the order of (6) of the entry on integer partitions.
   - $n = 0$: $f^\emptyset = 1$.
   - $n = 1$: $f^{(1)} = 1$.
   - $n = 2$: $f^{(2)}$, $f^{(1^2)}$ are $1$, $1$.
   - $n = 3$: $f^{(3)}$, $f^{(2, 1)}$, $f^{(1^3)}$ are $1$, $2$, $1$.
   - $n = 4$: $f^{(4)}$, $f^{(3, 1)}$, $f^{(2^2)}$, $f^{(2, 1^2)}$, $f^{(1^4)}$ are $1$, $3$, $2$, $3$, $1$.
   - $n = 5$: $f^{(5)}$, $f^{(4, 1)}$, $f^{(3, 2)}$, $f^{(3, 1^2)}$, $f^{(2^2, 1)}$, $f^{(2, 1^3)}$, $f^{(1^5)}$ are $1$, $4$, $5$, $6$, $5$, $4$, $1$.
7. (Distant cells and the cells of small entries) Let $t$ be a standard $\lambda$-tableau with set of entries $A$.
   - (i) If $(i, j)$ and $(i', j')$ are distinct cells of $[\lambda]$ with $i \le i'$ and $j \le j'$, then $t(i, j) < t(i', j')$.
   - (ii) For every integer $k \ge 0$, the set $\{c \in [\lambda] : t(c) \le k\}$ is the Young diagram of some integer partition. If $A = \{1, \dots, n\}$ and $k \le n$, it is a partition of $k$.
8. (Order-preserving change of entries) If $A \subseteq \mathbb{N}$ and $|A| = n$, there is exactly one bijection $\varepsilon : \{1, \dots, n\} \to A$ with $\varepsilon(p) < \varepsilon(q)$ whenever $p < q$. Sending $t$ to $\varepsilon \circ t$ is a bijection from the standard $\lambda$-tableaux to the standard $\lambda$-tableaux with set of entries $A$. In particular there are $f^\lambda$ standard $\lambda$-tableaux with set of entries $A$.

In the proof we use, about inequalities for integers, (Z1) of the entry on prime numbers and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

빈 벽의 왼쪽 위 구석에서 시작해 타일을 하루에 한 장씩 붙인다고 합시다. 새 타일은 왼쪽과 위쪽이 이미 채워진 자리에만 붙일 수 있습니다. $n$일 뒤에 모양이 $\lambda$가 되었을 때, 타일마다 붙인 날을 적으면 표준 타블로가 됩니다. $f^\lambda$는 모양 $\lambda$에 이르는 순서의 개수입니다. 마지막 날 붙인 타일은 떼어도 모양이 무너지지 않는 자리에 있고, 그것을 떼면 하루 전의 모양이 남습니다. (2)의 점화식이 이것입니다. 비유와 다른 점은 (8)입니다. 며칠을 쉬어서 날짜가 $2, 5, 6, 9$처럼 띄엄띄엄 있어도 순서만 같으면 같은 방법으로 셉니다.

표준이 아닌 타블로까지 모두 세면 모양과 관계없이 $n!$개입니다. 대칭군은 글자를 바꾸어 이 타블로들을 옮기고, 어느 타블로에서 어느 타블로로든 정확히 한 치환으로 갈 수 있습니다. 그러나 표준 타블로에 치환을 쓰면 대개 표준이 아니게 되므로 표준 타블로만으로는 이 작용이 닫혀 있지 않습니다. $n \ge 2$이면 $1$과 $n$을 맞바꾸는 치환이 늘 그런 예입니다. 맨 처음 칸의 글자 $1$이 가장 큰 글자가 되기 때문입니다.

## 성질의 증명

:::idea
이웃한 칸의 부등식을 이어 붙이면 오른쪽 아래의 칸일수록 글자가 크다. 그래서 가장 큰 글자는 떼어 낼 수 있는 칸에 있고, 작은 글자들의 칸은 왼쪽 위로 닫혀 있다. 개수에 관한 것은 가장 큰 글자의 칸으로 나누어 센다.
:::

:::proof
**(7)의 증명.** (i) $i \le i'$, $j \le j'$이면 $[\lambda]$가 왼쪽과 위로 닫혀 있으므로(영 그림과 켤레 분할의 (2)) $j \le s \le j'$인 $(i, s)$와 $i \le r \le i'$인 $(r, j')$은 모두 $[\lambda]$의 칸이다. $i$행을 따라 $j$열에서 $j'$열까지, 이어서 $j'$열을 따라 $i$행에서 $i'$행까지 이웃한 칸의 부등식을 이으면 $t(i, j) \le t(i', j')$이고, 두 칸이 다르므로 부등식을 적어도 한 번 써서 $<$이다. (ii) $t(i', j') \le k$이고 $i \le i'$, $j \le j'$이면 (i)에 의해 $t(i, j) \le k$이다. 곧 이 집합은 왼쪽과 위로 닫힌 유한집합이고 영 그림과 켤레 분할의 (2)를 쓴다. $A = \{1, \dots, n\}$이고 $k \le n$이면 $t(c) \le k$인 칸은 $k$개이다.

**(1)의 증명.** $\sigma \circ t$는 전단사의 합성이므로 $\lambda$-타블로이다. 항등치환 $\iota$에서 $\iota \circ t = t$이고 $(\sigma\tau) \circ t = \sigma \circ (\tau \circ t)$이므로 작용이다. $u = \sigma \circ t$인 것은 정확히 $\sigma = u \circ t^{-1}$일 때이고, 이것은 $\{1, \dots, n\}$의 치환이다. $[\lambda]$와 $\{1, \dots, n\}$은 원소의 개수가 같으므로 $\lambda$-타블로 $t_0$이 적어도 하나 있고, $\sigma$에 $\sigma \circ t_0$을 대응시키는 것은 $S_n$에서 $\lambda$-타블로 전체로 가는 전단사이다. $|S_n| = n!$이므로([[order-of-symmetric-group|대칭군의 위수]]의 (3)) $\lambda$-타블로는 $n!$개이다.

**(2)의 증명.** $n = 0$이면 $[\emptyset] = \emptyset$이고 $\emptyset$에서 $\emptyset$으로의 함수는 빈 함수 하나이며, 표준의 두 조건은 견줄 칸이 없어 성립한다. $n \ge 1$이라 하자.

(i) $c = (i, j)$이고 $t(c) = n$이면 $(i, j + 1)$이나 $(i + 1, j)$가 $[\lambda]$의 칸일 때 거기에 $n$보다 큰 글자가 있어야 하므로, 둘 다 $[\lambda]$에 없다. 영 그림과 켤레 분할의 (4)에 의해 $c$는 떼어 낼 수 있는 칸이다. $t$를 $[\lambda] - \{c\} = [\lambda - c]$로 제한하면 $\{1, \dots, n - 1\}$로의 전단사이고 이웃한 칸의 부등식은 그대로이다.

(ii) $u$가 표준 $(\lambda - c)$-타블로이면, $[\lambda - c]$ 위에서 $u$와 같고 $c$에서 값이 $n$인 $t$는 $\lambda$-타블로이다. 새로 생기는 이웃한 쌍은 $c$와 그 왼쪽 칸, $c$와 그 위쪽 칸뿐이고($c$의 오른쪽과 아래쪽에는 칸이 없다) $u$의 글자는 모두 $n$보다 작으므로 $t$는 표준이다. 이 대응은 제한의 역이다.

(iii) 표준 $\lambda$-타블로를 $t(c) = n$인 칸 $c$로 나눈다. (i)에 의해 $c$는 떼어 낼 수 있는 칸이고, (ii)에 의해 조각의 원소는 $f^{\lambda - c}$개이다.

**(3)의 증명.** $n$에 대한 [[mathematical-induction|귀납법]]을 쓴다. $f^\emptyset = 1$이다. $n \ge 1$이고 $n - 1$의 분할에서 성립하면, 영 그림과 켤레 분할의 (4)에 의해 떼어 낼 수 있는 칸 $c$가 있고 (2)의 (iii)에 의해 $f^\lambda \ge f^{\lambda - c} \ge 1$이다.

**(4)의 증명.** $c$에 $c^{T}$를 대응시키는 것은 $[\lambda]$에서 $[\lambda']$으로의 전단사이고 행의 이웃과 열의 이웃을 맞바꾼다. 따라서 $t$가 표준이면 $u$도 표준이고, 같은 대응을 $\lambda'$에 쓴 것이 역이다.

**(5)의 증명.** 모양이 $(n)$이면 $t(1, 1) < \cdots < t(1, n)$이 $1, \dots, n$이어야 하므로 표준 타블로는 하나이다. $(1^n)$은 그 켤레이다. $n \ge 2$이고 모양이 $(n - 1, 1)$이면 둘째 행의 글자 $k = t(2, 1)$은 $t(1, 1)$보다 크므로 $k \ge 2$이다. $k$를 정하면 첫째 행은 나머지 글자를 작은 것부터 적은 것으로 정해진다. 거꾸로 $2 \le k \le n$이면 이렇게 적은 것의 첫 칸은 $1$이므로 표준이다. 따라서 $n - 1$개이다.

**(6)의 증명.** (2), (4), (5)로 계산한다. $n \le 3$은 (5)에서 나온다. $n = 4$에서 (5)에 의해 $(4)$, $(3, 1)$, $(1^4)$의 값이 $1$, $3$, $1$이고, $(2, 1^2) = (3, 1)'$이므로 $3$이다. $(2^2)$에서 떼어 낼 수 있는 칸은 $(2, 2)$ 하나이므로 $f^{(2^2)} = f^{(2, 1)} = 2$이다. $n = 5$에서 (5)에 의해 $(5)$, $(4, 1)$, $(1^5)$의 값이 $1$, $4$, $1$이고 $(2, 1^3) = (4, 1)'$은 $4$이다. 또
$$
\begin{aligned}
f^{(3, 2)} &= f^{(2, 2)} + f^{(3, 1)} = 2 + 3 = 5, \\
f^{(3, 1^2)} &= f^{(2, 1^2)} + f^{(3, 1)} = 3 + 3 = 6
\end{aligned}
$$
이고 $(2^2, 1) = (3, 2)'$이므로 $5$이다.

**(8)의 증명.** $\varepsilon$의 존재와 유일성을 $n$에 대한 귀납법으로 보인다. $n = 0$이면 빈 함수 하나이다. $n \ge 1$이면 $A$에 가장 큰 원소 $a$가 있다(정렬 원리의 4). 조건을 만족하는 $\varepsilon$에서는 모든 $p$에서 $\varepsilon(p) \le \varepsilon(n)$이므로 $\varepsilon(n) = a$이고, $\varepsilon$을 $\{1, \dots, n - 1\}$로 제한한 것은 $A - \{a\}$로의 같은 성질을 갖는 전단사이다. 귀납 가정에 의해 그런 제한은 정확히 하나이고, 거기에 $\varepsilon(n) = a$를 더한 것은 조건을 만족한다. $p < q$인 것과 $\varepsilon(p) < \varepsilon(q)$인 것이 동치이므로($p \ge q$이면 $\varepsilon(p) \ge \varepsilon(q)$이다) $t$가 표준인 것과 $\varepsilon \circ t$가 표준인 것은 동치이고, $\varepsilon^{-1}$을 합성하는 것이 역이다. $\square$
:::

## 예시와 반례

:::example[모양이 $(3, 1, 1)$인 표준 타블로 여섯 개]
첫 칸은 $1$이고, 첫째 열의 나머지 두 칸에 $2, 3, 4, 5$ 가운데 둘을 골라 작은 것부터 적으면 첫째 행의 나머지는 저절로 정해집니다.
$$
\begin{array}{ccc} 1 & 4 & 5 \\ 2 \\ 3 \end{array}
\qquad
\begin{array}{ccc} 1 & 3 & 5 \\ 2 \\ 4 \end{array}
$$
$$
\begin{array}{ccc} 1 & 3 & 4 \\ 2 \\ 5 \end{array}
\qquad
\begin{array}{ccc} 1 & 2 & 5 \\ 3 \\ 4 \end{array}
$$
$$
\begin{array}{ccc} 1 & 2 & 4 \\ 3 \\ 5 \end{array}
\qquad
\begin{array}{ccc} 1 & 2 & 3 \\ 4 \\ 5 \end{array}
$$
$5$가 $(1, 3)$에 있는 것이 셋, $(3, 1)$에 있는 것이 셋입니다. $5$를 떼면 앞의 셋은 모양 $(2, 1, 1)$, 뒤의 셋은 모양 $(3, 1)$의 표준 타블로가 되어 $f^{(3, 1^2)} = 3 + 3$과 맞습니다.
:::

:::example[글자의 집합이 $\{2, 5, 7\}$인 표준 타블로]
$\varepsilon(1) = 2$, $\varepsilon(2) = 5$, $\varepsilon(3) = 7$입니다. 모양이 $(2, 1)$인 표준 타블로 둘에서 글자를 바꾸면
$$
\begin{array}{cc} 2 & 5 \\ 7 \end{array}
\qquad
\begin{array}{cc} 2 & 7 \\ 5 \end{array}
$$
이고, 글자의 집합이 $\{2, 5, 7\}$인 모양 $(2, 1)$의 표준 타블로는 이 둘뿐입니다.
:::

:::counterexample[행은 커지지만 열에서 어긋나는 $(2, 2)$-타블로]
첫째 행이 $1$, $4$이고 둘째 행이 $2$, $3$인 $(2, 2)$-타블로는 두 행이 모두 커지지만 둘째 열이 $4$, $3$이므로 표준이 아닙니다. 가장 큰 글자 $4$가 떼어 낼 수 없는 칸 $(1, 2)$에 있다는 것으로도 알 수 있습니다. $(1\ 2)$를 표준 타블로에 써도 표준이 아니게 될 수 있습니다. 첫째 행이 $1$, $2$이고 둘째 행이 $3$인 타블로는 첫째 행이 $2$, $1$로 바뀝니다.
:::

## 확인 질문

:::check[$f^{(3, 2, 1)}$은 얼마인가?]
떼어 낼 수 있는 칸은 $(1, 3)$, $(2, 2)$, $(3, 1)$이고 떼면 차례로 $(2, 2, 1)$, $(3, 1, 1)$, $(3, 2)$가 남습니다. 따라서 $5 + 6 + 5 = 16$입니다.
:::

:::check[$n = 4$에서 $f^\lambda$의 제곱을 모두 더하면 얼마인가?]
$1^2 + 3^2 + 2^2 + 3^2 + 1^2 = 24$이고 $4! = 24$와 같습니다. 이 항목은 이 일치가 다른 $n$에서도 일어나는지를 말하지 않습니다. $n = 5$에서는 $1 + 16 + 25 + 36 + 25 + 16 + 1 = 120 = 5!$입니다.
:::
