---
title: 가넷 관계
title_en: Garnir relations
aliases: [가르니르 관계, 폴리타블로이드의 두 열 관계, Garnir relations, Garnir relation, straightening relations]
kind: theorem
field: group-theory
msc: ["20C30", "05E10"]
level: undergrad
summary: 타블로의 두 열에서 글자를 합쳐서 왼쪽 열의 길이보다 많이 골라 그 글자들을 모든 방법으로 섞으면, 부호를 붙인 폴리타블로이드의 합이 0 이다. 두 열에 놓이는 글자의 집합이 같은 항은 서로 같으므로 집합마다 한 항씩만 더해도 0 이고, 이것으로 폴리타블로이드 하나를 다른 것들로 적는다.
requires: [integer-partition, young-diagram, standard-young-tableau, young-permutation-representation, column-sign-operator, specht-representation, symmetric-group, subgroup, sign-of-a-permutation, cycle-permutation, pigeonhole-principle, number-of-subsets-of-given-size, sum-over-a-finite-set-in-an-abelian-group, complex-field, prime-number, well-ordering-principle]
proof: full
sources:
  - ref: grinberg-symmetric-group-algebra
    loc: "5.8.1. Notations and some harmless lemmas, Lemma 5.8.4 (p.346), Lemma 5.8.7 (p.349); 5.8.3. The Garnir relations, Theorem 5.8.17 (p.356), Example 5.8.18 (p.357), Remark 5.8.19 (p.358), Exercise 5.8.2 (p.361); 5.9.1. The theorem, Example 5.9.2 (pp.361–362); 5.9.4. Proof of the standard basis theorem, Lemma 5.9.13 (p.369), 각주 81 (p.370)"
    checked: original
    note: "Theorem 5.8.17 이 아무 그림 모양에서 이 정리를 진술한다. 거기의 left transversal 을 Remark 5.8.19 의 첫째 방법, 곧 두 부분에서 저마다 커지는 치환으로 잡은 것이 (2)의 (ii)이다. (2)의 (i)은 Exercise 5.8.2 이다. (3)에서 고르는 두 집합은 Example 5.9.2, Lemma 5.8.7, Lemma 5.9.13 의 증명의 것이다. 각주 81 은 (3)의 등식에 해당하는, 고른 글자의 개수가 두 열이 차지하는 행의 개수보다 꼭 하나 많다는 것을 까닭을 묻는 말과 함께 적는다. 증명은 Lemma 5.8.4 처럼 한 행에 놓이는 두 글자의 호환을 쓰지만, 군환의 원소 대신 치환 위의 합으로 적고 잉여류의 대표계를 쓰지 않는다."
  - ref: kochhar-wildon-murnaghan-nakayama
    loc: "2.2. Garnir relations and the Standard Basis Theorem, 식 (2.3), (2.4) (p.4); 2.3. A filtration for Specht modules, Example 2.8 (pp.7–8)"
    checked: original
    note: "식 (2.4)가 이웃한 두 열에서 (3)의 집합으로 만든 관계이고, 대표로 호환들의 곱을 쓴다. Example 2.8 은 기운 모양을 붙인 타블로에서 이 관계로 한 번 고쳐 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$n$은 자연수이고 $\lambda$는 $n$의 [[integer-partition|분할]], $t$는 $\lambda$-타블로이다. 표준일 필요는 없다. 영 그림 $[\lambda]$와 켤레 분할 $\lambda'$은 [[young-diagram|영 그림과 켤레 분할]]의 것이고, $\lambda'_j$는 $j$열의 칸의 개수이다. 타블로와 $\sigma \circ t$는 [[standard-young-tableau|표준 영 타블로와 그 개수]], 열 번호 $\operatorname{col}_t$와 열 안정자 $C_t$는 [[column-sign-operator|행 안정자와 열 안정자, 열 부호 합]], 폴리타블로이드 $\mathbf{e}_t$는 [[specht-representation|폴리타블로이드와 슈페히트 표현]]의 것이다. $S_n$과 그 항등원 $e$는 [[symmetric-group|대칭군]], $\operatorname{sgn}$은 [[sign-of-a-permutation|치환의 부호]], 원소가 $a$개인 부분집합 전체 $\mathscr{P}_a(Z)$는 [[number-of-subsets-of-given-size|주어진 크기의 부분집합의 개수]]의 것이다. 합 $\sum$은 [[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]이고, 실수를 복소수 자리에 쓰는 것은 [[complex-field|복소수체]]의 (3)의 약속을 따른다.

$j$, $k$는 $1 \le j < k \le \lambda_1$인 정수이다. $X$는 $t$의 $j$열의 글자로 된, $Y$는 $t$의 $k$열의 글자로 된 공집합이 아닌 집합이고
$$
|X| + |Y| > \lambda'_j
$$
라 하자. $Z = X \cup Y$로 두고, $Z$ 밖의 글자를 모두 고정하는 치환 전체를
$$
\begin{aligned}
S_{n,Z} = \{&\sigma \in S_n : \\
&x \in \{1, \dots, n\} - Z \text{이면} \\
&\sigma(x) = x\}
\end{aligned}
$$
로 쓴다. 이것은 $S_n$의 [[subgroup|부분군]]이다. $U \in \mathscr{P}_{|X|}(Z)$마다, $\theta_U \in S_{n,Z}$를 $X$의 글자를 $U$의 글자로, $Y$의 글자를 $Z - U$의 글자로 각각 크기의 순서대로 보내는 치환이라 하자. 곧 $\theta_U(X) = U$, $\theta_U(Y) = Z - U$이고, $x < y$인 두 글자가 함께 $X$에 있거나 함께 $Y$에 있으면 $\theta_U(x) < \theta_U(y)$이다. 이런 치환은 정확히 하나이고 $\theta_X = e$이다. 기호 $S_{n,Z}$와 $\theta_U$는 이 항목에서만 쓴다.

다음이 성립한다.

1. (섞은 합은 $0$)
   $$
   \sum_{\sigma \in S_{n,Z}} \operatorname{sgn}(\sigma)\, \mathbf{e}_{\sigma \circ t} = 0
   $$
   이다.
2. (집합마다 한 항)
   - (i) $\sigma, \tau \in S_{n,Z}$이고 $\sigma(X) = \tau(X)$이면 $\operatorname{sgn}(\sigma)\, \mathbf{e}_{\sigma \circ t} = \operatorname{sgn}(\tau)\, \mathbf{e}_{\tau \circ t}$이다.
   - (ii) (**가넷 관계**, Garnir relation)
     $$
     \sum_{U \in \mathscr{P}_{|X|}(Z)} \operatorname{sgn}(\theta_U)\, \mathbf{e}_{\theta_U \circ t} = 0
     $$
     이다. 따라서 $\mathbf{e}_t$는 $U \ne X$인 $U$에서 $-\operatorname{sgn}(\theta_U)\,\mathbf{e}_{\theta_U \circ t}$를 모두 더한 것이다.
3. (이웃한 두 열) $(i, j), (i, j + 1) \in [\lambda]$라 하자. $X$가 $t$의 $j$열에서 $i$행이나 그 아래에 있는 글자 전체이고 $Y$가 $j + 1$열에서 $i$행이나 그 위에 있는 글자 전체이면, $|X| + |Y| = \lambda'_j + 1$이다. 따라서 $k = j + 1$로 두고 (1)과 (2)를 쓸 수 있다.

증명에서 정수의 계산과 부등식에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Let $n$ be a natural number, $\lambda$ a partition of $n$ and $t$ a $\lambda$-tableau, not necessarily standard. Young diagrams, the conjugate partition $\lambda'$ (so $\lambda'_j$ is the number of cells in column $j$), the column stabilizer $C_t$, polytabloids $\mathbf{e}_t$ and the set $\mathscr{P}_a(Z)$ of $a$-element subsets are as in their entries. The identity of $S_n$ is $e$.

Let $j$, $k$ be integers with $1 \le j < k \le \lambda_1$. Let $X$ be a nonempty set of letters in column $j$ of $t$ and $Y$ a nonempty set of letters in column $k$ of $t$, and assume
$$
|X| + |Y| > \lambda'_j .
$$
Put $Z = X \cup Y$ and
$$
\begin{aligned}
S_{n,Z} = \{&\sigma \in S_n : \sigma(x) = x \\
&\text{for } x \in \{1, \dots, n\} - Z\},
\end{aligned}
$$
a subgroup of $S_n$. For $U \in \mathscr{P}_{|X|}(Z)$ let $\theta_U \in S_{n,Z}$ be the permutation that maps $X$ onto $U$ and $Y$ onto $Z - U$, preserving the order of the letters within $X$ and within $Y$. There is exactly one such permutation, and $\theta_X = e$. The symbols $S_{n,Z}$ and $\theta_U$ are used only in this entry.

The following hold.

1. (The shuffled sum is $0$)
   $$
   \sum_{\sigma \in S_{n,Z}} \operatorname{sgn}(\sigma)\, \mathbf{e}_{\sigma \circ t} = 0 .
   $$
2. (One term for each set)
   - (i) If $\sigma, \tau \in S_{n,Z}$ and $\sigma(X) = \tau(X)$, then $\operatorname{sgn}(\sigma)\, \mathbf{e}_{\sigma \circ t} = \operatorname{sgn}(\tau)\, \mathbf{e}_{\tau \circ t}$.
   - (ii) (**Garnir relation**)
     $$
     \sum_{U \in \mathscr{P}_{|X|}(Z)} \operatorname{sgn}(\theta_U)\, \mathbf{e}_{\theta_U \circ t} = 0 .
     $$
     Hence $\mathbf{e}_t$ is the sum of $-\operatorname{sgn}(\theta_U)\,\mathbf{e}_{\theta_U \circ t}$ over all $U \ne X$.
3. (Two adjacent columns) Let $(i, j), (i, j + 1) \in [\lambda]$. If $X$ consists of all letters of column $j$ of $t$ in row $i$ or below, and $Y$ of all letters of column $j + 1$ in row $i$ or above, then $|X| + |Y| = \lambda'_j + 1$. Hence (1) and (2) apply with $k = j + 1$.

For computations and inequalities with integers the proof uses (Z1) of the entry on prime numbers and the rules of computation and (Z5)–(Z7) accepted in the statement of the well-ordering principle.
:::

## 직관

폴리타블로이드 $\mathbf{e}_t$는 열 안에서 글자를 섞고 부호를 붙여 더한 것입니다. 여기서는 두 열에 걸친 글자의 집합 $Z$를 더 섞습니다. $\mathbf{e}_t$에 나오는 단어는 $Z$의 글자에 행 번호를 하나씩 줍니다. $j$열의 글자도 $k$열의 글자도 $1$부터 $\lambda'_j$까지의 번호만 받을 수 있는데, $Z$의 글자는 $\lambda'_j$개보다 많습니다. 그래서 어느 단어에서나 $Z$의 두 글자가 같은 번호를 받습니다. 그 두 글자를 맞바꾸어도 단어는 그대로이고 부호만 바뀌므로, $Z$를 모든 방법으로 섞어 부호를 붙여 더하면 항들이 짝지어 지워집니다.

(1)의 합에는 겹치는 항이 많습니다. $X$의 글자끼리, $Y$의 글자끼리만 섞는 것은 열 안의 일이라 폴리타블로이드의 부호만 바꾸고, 그 부호를 앞의 부호가 지웁니다. 겹치는 것을 하나로 세면 $X$의 자리에 어느 글자들이 가는지, 곧 집합 $U$마다 한 항이 남습니다.

$t(i, j) > t(i, j + 1)$이라 표준이 아닌 자리가 있을 때 (3)의 집합으로 (2)를 쓰면 $\mathbf{e}_t$를 다른 폴리타블로이드로 바꾸어 적습니다. 이것을 되풀이하면 표준 폴리타블로이드에 이른다는 것으로 기저 정리의 생성 부분을 증명하는 길이 있습니다. 이 강의는 기저 정리를 개수로 증명했으므로, 이 관계는 좌표를 손으로 구하는 도구로 읽으면 됩니다.

## 증명

:::idea
$\mathbf{e}_t$를 단어로 전개하고, 단어마다 $S_{n,Z}$ 위의 합이 $0$임을 보인다.
:::

:::hint
$\pi \in C_t$일 때 단어 $\pi \cdot \operatorname{row}_t$가 $Z$의 글자의 자리에서 갖는 값은 어느 범위에 있는가?
:::

:::hint
단어 $w$에서 $w(x) = w(y)$이면 $(x\ y) \cdot w$는 무엇인가? 합의 첨자 $\sigma$를 $\sigma(x\ y)$로 바꾸면 부호는 어떻게 되는가?
:::

:::proof
$M^\lambda$의 준동형을 $\rho$로 쓴다. $X$의 글자는 $j$열에, $Y$의 글자는 $k$열에 있고 $j \ne k$이므로 $X \cap Y = \emptyset$이고 $|Z| = |X| + |Y|$이다. $S_{n,Z}$는 $e$를 포함하고 곱과 역에 닫혀 있으므로 부분군이다. $\theta_U$가 정확히 하나라는 것은, 원소의 개수가 같은 두 유한한 자연수의 집합 사이에 순서를 지키는 전단사가 정확히 하나라는 데서 나온다([[standard-young-tableau|표준 영 타블로와 그 개수]]의 (8)). $|Y| = |Z - U|$이므로 $Y$에서도 그렇다. $U = X$이면 항등함수가 그런 전단사이므로 $\theta_X = e$이다.

**(1)의 증명.** 폴리타블로이드와 슈페히트 표현의 (1)과 (2)에 의해, $\pi \in C_t$마다 $w_\pi = \pi \cdot \operatorname{row}_t$로 쓰면
$$
\begin{aligned}
\mathbf{e}_{\sigma \circ t} &= \rho(\sigma)\mathbf{e}_t \\
&= \sum_{\pi \in C_t} \operatorname{sgn}(\pi)\, e_{\sigma \cdot w_\pi}
\end{aligned}
$$
이다. 여기에 $\operatorname{sgn}(\sigma)$를 곱해 $\sigma$에 관해 더하고 합의 순서를 바꾸면, (1)의 왼쪽은
$$
\begin{gathered}
\sum_{\pi \in C_t} \operatorname{sgn}(\pi)\, A_\pi, \\
A_\pi = \sum_{\sigma \in S_{n,Z}} \operatorname{sgn}(\sigma)\, e_{\sigma \cdot w_\pi}
\end{gathered}
$$
이다. 모든 $\pi \in C_t$에서 $A_\pi = 0$임을 보이면 된다.

$z \in Z$라 하자. $w_\pi(z) = \operatorname{row}_t(\pi^{-1}(z))$이고, $\pi^{-1} \in C_t$이므로 $\pi^{-1}(z)$는 $z$와 같은 열, 곧 $j$열이나 $k$열에 있다. $j < k$이므로 $\lambda'_k \le \lambda'_j$이고, 따라서 $1 \le w_\pi(z) \le \lambda'_j$이다. $|Z| > \lambda'_j$이므로 [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $w_\pi(x) = w_\pi(y)$인 서로 다른 $x, y \in Z$가 있다. $\tau = (x\ y)$라 하면 $\tau \in S_{n,Z}$이고 $w_\pi \circ \tau^{-1} = w_\pi$, 곧 $\tau \cdot w_\pi = w_\pi$이다. $\sigma$를 $\sigma\tau$로 보내는 것은 $S_{n,Z}$에서 자신으로 가는 전단사이고 $\operatorname{sgn}(\sigma\tau) = -\operatorname{sgn}(\sigma)$이므로
$$
\begin{aligned}
A_\pi &= \sum_{\sigma \in S_{n,Z}} \operatorname{sgn}(\sigma\tau)\, e_{(\sigma\tau) \cdot w_\pi} \\
&= -\sum_{\sigma \in S_{n,Z}} \operatorname{sgn}(\sigma)\, e_{\sigma \cdot w_\pi} \\
&= -A_\pi
\end{aligned}
$$
이다. 따라서 $A_\pi = 0$이다.

**(2)의 (i)의 증명.** $\kappa = \sigma^{-1}\tau$라 하자. $\kappa \in S_{n,Z}$이고 $\kappa(X) = X$이므로 $\kappa(Y) = Y$이다. 곧 $\kappa$는 $j$열의 글자인 $X$, $k$열의 글자인 $Y$를 저마다 자신으로 보내고 나머지 글자를 고정하므로 $\operatorname{col}_t \circ \kappa = \operatorname{col}_t$이고 $\kappa \in C_t$이다. $\tau = \sigma\kappa$이므로 폴리타블로이드와 슈페히트 표현의 (2)와 (3)에 의해
$$
\begin{aligned}
\mathbf{e}_{\tau \circ t} &= \rho(\sigma)\mathbf{e}_{\kappa \circ t} \\
&= \operatorname{sgn}(\kappa)\, \mathbf{e}_{\sigma \circ t}
\end{aligned}
$$
이다. 양쪽에 $\operatorname{sgn}(\tau) = \operatorname{sgn}(\sigma)\operatorname{sgn}(\kappa)$를 곱하고 $\operatorname{sgn}(\kappa)^2 = 1$을 쓰면 된다.

**(2)의 (ii)의 증명.** $a = |X|$라 하고, $U \in \mathscr{P}_a(Z)$마다 $D_U = \{\sigma \in S_{n,Z} : \sigma(X) = U\}$라 하자. $\sigma \in S_{n,Z}$이면 $\sigma(Z) = Z$이고 $\sigma$는 단사이므로 $\sigma(X) \in \mathscr{P}_a(Z)$이다. 곧 $S_{n,Z}$의 원소는 저마다 정확히 하나의 $D_U$에 속한다. $\kappa$를 $\theta_U\kappa$로 보내는 것은 $D_X$에서 $D_U$로 가는 전단사이다. 역은 $\sigma$를 $\theta_U^{-1}\sigma$로 보내는 것이다. 따라서 $q = |D_X|$라 하면 모든 $U$에서 $|D_U| = q$이고, $e \in D_X$이므로 $q \ge 1$이다. $\theta_U \in D_U$이므로 (i)에 의해 $D_U$ 위에서 $\operatorname{sgn}(\sigma)\,\mathbf{e}_{\sigma \circ t}$는 늘 $\operatorname{sgn}(\theta_U)\,\mathbf{e}_{\theta_U \circ t}$이다. (1)의 합을 $D_U$마다 나누어 더하면([[sum-over-a-finite-set-in-an-abelian-group|아벨군 값의 유한집합 위의 합]]의 (8))
$$
q \sum_{U \in \mathscr{P}_a(Z)} \operatorname{sgn}(\theta_U)\, \mathbf{e}_{\theta_U \circ t} = 0
$$
이다. $q$로 나누면 된다. $U = X$인 항은 $\theta_X = e$이므로 $\mathbf{e}_t$이고, 이것만 남기고 옮기면 둘째 문장이 나온다.

**(3)의 증명.** $j$열의 칸은 $(1, j), \dots, (\lambda'_j, j)$이므로 $i$행이나 그 아래의 글자는 $\lambda'_j - i + 1$개이다. $(i, j + 1) \in [\lambda]$이므로 $j + 1$열에서 $i$행이나 그 위의 글자는 $i$개이다. $i \ge 1$이고 $i \le \lambda'_j$이므로 두 집합은 공집합이 아니고, 더하면 $\lambda'_j + 1$이다.
:::

## 예시와 반례

:::example[$\lambda = (2, 1, 1)$에서 한 번에 고쳐 쓰기]
$$
t = \begin{array}{cc} 2 & 1 \\ 3 & \\ 4 & \end{array}
$$
는 첫째 행이 $2, 1$이라 표준이 아닙니다. (3)에서 $i = 1$, $j = 1$로 두면 $X = \{2, 3, 4\}$, $Y = \{1\}$이고 $Z = \{1, 2, 3, 4\}$입니다. $X$가 아닌 $U$는 셋이고, $\theta_U$는 $1$이 가는 곳인 $Z - U$의 원소로 정해집니다.

- $U = \{1, 3, 4\}$: $\theta_U = (1\ 2)$, 부호는 $-1$입니다.
- $U = \{1, 2, 4\}$: $\theta_U = (1\ 3\ 2)$, 부호는 $1$입니다.
- $U = \{1, 2, 3\}$: $\theta_U = (1\ 4\ 3\ 2)$, 부호는 $-1$입니다.

둘째 열에 $2$, $3$, $4$가 있는 표준 타블로를 차례로 $t_2$, $t_3$, $t_4$라 하면, 세 $\theta_U \circ t$가 바로 이것들이고
$$
\mathbf{e}_t = \mathbf{e}_{t_2} - \mathbf{e}_{t_3} + \mathbf{e}_{t_4}
$$
입니다. 한 번에 표준 폴리타블로이드만으로 적혔습니다.
:::

:::example[칸이 하나씩인 두 열]
$j$열과 $k$열의 칸이 하나씩이면 $\lambda'_j = 1$이므로 $X = \{x\}$, $Y = \{y\}$로 쓸 수 있습니다. $U$는 $\{x\}$와 $\{y\}$ 둘이고 $\theta_{\{y\}} = (x\ y)$이므로 (2)의 (ii)는 $\mathbf{e}_t = \mathbf{e}_{(x\ y) \circ t}$입니다. 첫째 행에서 칸이 하나뿐인 열에 놓인 두 글자는 맞바꾸어도 폴리타블로이드가 같습니다. $\lambda = (n)$이면 모든 열이 이러하고, 모든 폴리타블로이드가 $e_{11 \cdots 1}$ 하나입니다.
:::

:::counterexample[고른 글자가 $\lambda'_j$개일 때]
조건 $|X| + |Y| > \lambda'_j$를 $\ge$로 바꿀 수 없습니다. $\lambda = (2, 1)$이고 $t$의 첫째 행이 $2, 1$, 둘째 행이 $3$이라 합시다. $X = \{2\}$, $Y = \{1\}$이면 $|X| + |Y| = 2 = \lambda'_1$입니다. $S_{3,Z} = \{e, (1\ 2)\}$이고, (1)의 왼쪽은 $\mathbf{e}_t - \mathbf{e}_{(1\ 2) \circ t}$입니다. 단어를 글자를 이어 적어 나타내면
$$
\begin{aligned}
\mathbf{e}_t &= e_{112} - e_{121}, \\
\mathbf{e}_{(1\ 2) \circ t} &= e_{112} - e_{211}
\end{aligned}
$$
이므로 차는 $e_{211} - e_{121} \ne 0$입니다. $\mathbf{e}_t$의 단어 $112$에서는 $1$과 $2$가 모두 $1$행에 있어 지워지지만, $121$에서는 $1$이 $1$행에, $2$가 $2$행에 있어 지워지지 않습니다.
:::

## 확인 질문

:::check[(2)의 (ii)의 합에는 항이 몇 개 있는가?]
$|Z| = |X| + |Y|$개의 글자에서 $|X|$개를 고르는 방법의 수만큼 있습니다. (3)의 집합이면 $\lambda'_j + 1$개에서 $i$개를 고르는 수입니다. $Y$의 글자가 $i$개이기 때문입니다. 첫 예에서는 $4$개에서 $1$개를 고르므로 $4$개입니다.
:::

:::check[$\lambda = (1^n)$이면 이 정리는 무엇을 말하는가?]
아무것도 말하지 않습니다. $\lambda_1 = 1$이라 $1 \le j < k \le \lambda_1$인 두 열이 없습니다. 이때 폴리타블로이드 사이의 관계는 열 안에서 옮기면 부호가 붙는다는 것뿐이고, 모두 $\mathbf{e}_t$ 하나의 $1$배나 $-1$배입니다.
:::
