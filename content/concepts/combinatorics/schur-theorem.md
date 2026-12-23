---
title: 합에 관한 슈어 정리
title_en: Schur's Theorem on Sums
aliases: [슈어 정리, 슈어의 합 정리, 슈어 수, Schur's theorem, Schur number, Schur triple]
kind: theorem
field: combinatorics
msc: ["05D10", "11B75"]
level: undergrad
summary: N 이 충분히 크면 1 부터 N 까지의 자연수를 r 개의 색으로 어떻게 칠해도 x + y = z 이고 색이 같은 x, y, z 가 있음을 여러 색의 램지 정리로 증명한다. 그런 세 수를 피할 수 있는 가장 큰 N 을 슈어 수로 정하고, 서로 다른 x 와 y 를 얻는 꼴과 자연수 전체를 칠하는 꼴을 함께 다룬다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, adding-or-removing-an-element, number-of-subsets-of-given-size, prime-number, well-ordering-principle, even-and-odd, prime-power-divisors, factorial, graph-homogeneous-set, multicolor-ramsey-theorem]
proof: full
sources:
  - ref: gasarch-schur-and-primes
    loc: "2. Preliminaries, Lemma 2.1, p. 3"
    checked: original
    note: "이 보조정리는 0 을 뺀 자연수 전체를 유한 개의 색으로 칠하는 꼴이고, 이 항목의 (4)에서 x 와 y 가 서로 다르다는 말을 뺀 것이다. 증명은 싣지 않고 “It can be proven from Ramsey’s Theorem.”이라고만 적는다. 이 항목은 그 길을 따라 (1)–(4)의 증명을 모두 적었다."
  - ref: dinasso-luperi-baglini-rado-theorem
    loc: "1절 Theorem 1.3 과 그 앞 문단, Theorem 1.5, p. 2; Theorem 1.7, p. 3; 4.2절의 마지막 문단과 각주 7, Proposition 4.7 의 증명, p. 8; References [12], p. 11"
    checked: original
    note: "Theorem 1.3 은 자연수(양의 정수) 전체를 칠하는 꼴이고 세 수를 “Schur triple”이라 부른다. 4.2절의 마지막 문단은 유한한 구간을 칠하는 꼴을 이것에서 콤팩트성으로 얻고, 거꾸로 가는 쪽은 자명하다고 적는다. 이 항목은 유한한 꼴 (1)을 바로 증명하므로 콤팩트성을 쓰지 않는다. 역사 서술의 근거도 여기이다. Theorem 1.5 는 등차수열과 그 공차의 배수가 한 색이라는 정리이고, 출처는 슈어 정리가 이것의 특별한 경우라고 적는다. Theorem 1.7(라도의 정리)을 방정식 2x − y = 0 에 쓰면 계수 2, −1 의 공집합이 아닌 어떤 모임도 합이 0 이 아니므로, 색이 같은 x 와 2x 가 없는 유한 색칠이 있다. 반례 'x = y 인 합을 바라기'가 그런 색칠이다. 확인 질문에서 k 에 mk 의 색을 주는 방법은 Proposition 4.7 의 증명에도 나온다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
유한집합, "원소를 $r$개 갖는다", $\{1, \dots, N\}$은 [[finite-set|유한집합]]의 것이고, $\mathbb{N}$은 양의 정수의 집합이다. 같은 색의 여러 색 램지 수 $\operatorname{R}_r(k)$는 [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (iv)의 것이고, 계승 $r!$은 [[factorial|계승]]의 것이다. 이 정리는 표현론의 슈어 보조정리나 복소 정사각행렬의 슈어 삼각화와 이름만 같은 다른 정리이다.

$X \subseteq \mathbb{N}$이고 $c$가 $X$ 위의 함수라 하자. $c$에 **색이 같은 합**(monochromatic sum)이 있다는 것은 정확히
$$
x + y = z, \qquad c(x) = c(y) = c(z)
$$
인 $x, y, z \in X$가 있다는 것이다. 여기서 $x = y$인 경우도 허락한다. 이런 $x$, $y$, $z$를 $c$의 색이 같은 합이라 부른다.

$r$이 자연수라 하자. 다음이 성립한다. (1), (3), (4)에서 $C$는 원소를 $r$개 갖는 집합이다.

1. (슈어 정리) $N$이 $N \ge \operatorname{R}_r(3) - 1$인 자연수이면, 모든 함수 $c : \{1, \dots, N\} \to C$에 색이 같은 합이 있다.
2. (슈어 수) 색이 같은 합이 없는 함수 $c : \{1, \dots, N\} \to \{1, \dots, r\}$이 있는 자연수 $N$ 가운데 가장 큰 것이 있다. 그것을 **슈어 수**(Schur number)라 하고 $\operatorname{Sch}(r)$로 쓴다.
   - (i) 자연수 $N$에 대하여, 색이 같은 합이 없는 함수 $c : \{1, \dots, N\} \to \{1, \dots, r\}$이 있는 것은 정확히 $N \le \operatorname{Sch}(r)$일 때이다.
   - (ii) $1 \le \operatorname{Sch}(r) \le \operatorname{R}_r(3) - 2 \le 3 \cdot r! - 2$이다.
3. (서로 다른 두 수의 합) $N$이 $N \ge \operatorname{R}_r(4) - 1$인 자연수이면, 모든 함수 $c : \{1, \dots, N\} \to C$에 $x \ne y$인 색이 같은 합 $x$, $y$, $z$가 있다. 이때 $x$, $y$, $z$는 모두 다르다.
4. (자연수 전체) 모든 함수 $c : \mathbb{N} \to C$에 $x \ne y$인 색이 같은 합 $x$, $y$, $z$가 있다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Finite sets, "having $r$ elements", and $\{1, \dots, N\}$ are as in the entry on finite sets, and $\mathbb{N}$ is the set of positive integers. The multicolor Ramsey number $\operatorname{R}_r(k)$ with equal arguments is that of part (1)(iv) of the entry on Ramsey's theorem for several colors, and $r!$ is the factorial. This theorem shares only its name with Schur's lemma in representation theory and with the Schur triangularization of complex square matrices; it is a different theorem.

Let $X \subseteq \mathbb{N}$ and let $c$ be a function on $X$. We say that $c$ has a **monochromatic sum** exactly when there are $x, y, z \in X$ with
$$
x + y = z, \qquad c(x) = c(y) = c(z).
$$
Here $x = y$ is allowed. Such $x$, $y$, $z$ are called a monochromatic sum of $c$.

Let $r$ be a natural number. The following hold. In (1), (3), and (4), $C$ is a set with $r$ elements.

1. (Schur's theorem) If $N$ is a natural number with $N \ge \operatorname{R}_r(3) - 1$, then every function $c : \{1, \dots, N\} \to C$ has a monochromatic sum.
2. (Schur numbers) Among the natural numbers $N$ for which there is a function $c : \{1, \dots, N\} \to \{1, \dots, r\}$ with no monochromatic sum, there is a largest one. It is called the **Schur number** and written $\operatorname{Sch}(r)$.
   - (i) For a natural number $N$, there is a function $c : \{1, \dots, N\} \to \{1, \dots, r\}$ with no monochromatic sum exactly when $N \le \operatorname{Sch}(r)$.
   - (ii) $1 \le \operatorname{Sch}(r) \le \operatorname{R}_r(3) - 2 \le 3 \cdot r! - 2$.
3. (Sums of two distinct numbers) If $N$ is a natural number with $N \ge \operatorname{R}_r(4) - 1$, then every function $c : \{1, \dots, N\} \to C$ has a monochromatic sum $x$, $y$, $z$ with $x \ne y$. In this case $x$, $y$, $z$ are all distinct.
4. (All natural numbers) Every function $c : \mathbb{N} \to C$ has a monochromatic sum $x$, $y$, $z$ with $x \ne y$.

For computation and order in the integers, the proof uses (Z1) of the entry on prime numbers and the laws of computation, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the entry on the well-ordering principle.
:::

## 직관

램지 정리는 두 점을 잇는 쌍을 칠하고, 이 정리는 수를 칠합니다. 둘을 잇는 것은 "두 점 사이의 거리"입니다. 수직선 위에 점 $1, 2, \dots, N + 1$을 놓고, 두 점을 잇는 쌍에 그 거리의 색을 줍니다. 수 $d$의 색을 알면 거리가 $d$인 쌍의 색이 모두 정해집니다.

점 셋을 왼쪽부터 $i$, $j$, $l$이라 하면 $i$에서 $j$까지의 거리와 $j$에서 $l$까지의 거리를 더한 것이 $i$에서 $l$까지의 거리입니다. 그러므로 세 쌍의 색이 모두 같은 세 점을 찾으면, 세 거리가 바로 색이 같은 $x$, $y$, $z = x + y$입니다. 그런 세 점이 있다는 것은 여러 색의 램지 정리가 이미 말해 줍니다. 색이 유한 개라는 것과 $N$이 충분히 크다는 것은 모두 이 램지 정리에서 쓰입니다.

세 점이 같은 간격으로 놓이면 $x = y$가 됩니다. 이것을 피하려면 점 넷을 찾습니다. 앞의 세 점이 같은 간격이면 셋째 점 대신 넷째 점을 써서 둘째 거리를 늘리면 됩니다.

## 증명

:::idea
$c : \{1, \dots, N\} \to C$가 있을 때 $\{1, \dots, N + 1\}$의 쌍 $\{i, j\}$에 큰 수에서 작은 수를 뺀 값의 색을 준다. 이 쌍의 색칠에 대하여 동질인 원소 $3$개의 집합이 색이 같은 합을 준다.
:::

:::hint
$i < j < l$이면 $(j - i) + (l - j) = l - i$입니다.
:::

:::hint
(2)에서는 색이 같은 합이 없는 함수를 더 작은 구간으로 제한해도 색이 같은 합이 생기지 않는다는 것을 쓰세요.
:::

:::hint
(3)에서는 원소가 $4$개인 동질 부분집합 $\{i, j, l, m\}$을 잡고, $j - i$와 $l - j$가 같은 경우에 $l$ 대신 $m$을 쓰세요.
:::

:::proof
**차의 색칠.** $N$이 자연수이고 $c : \{1, \dots, N\} \to C$가 함수라 하자. $V = \{1, \dots, N + 1\}$이라 하면 [[finite-set]]의 (F2)에 의해 $|V| = N + 1$이다. $\mathscr{P}_2(V)$의 원소는 $i < j$인 $i, j \in V$로 $\{i, j\}$라 하나의 방법으로 쓰이고, 이때 $1 \le j - i \le N$이다. 따라서 $i < j$일 때
$$
b(\{i, j\}) = c(j - i)
$$
로 정한 $b : \mathscr{P}_2(V) \to C$는 함수, 곧 [[graph-homogeneous-set|쌍의 색칠]]이다. $A \subseteq V$가 $b$에 대하여 색 $q$로 동질이면, $i < j$인 모든 $i, j \in A$에서 $c(j - i) = q$이다. 이 사실을 $(\ast)$라 하자.

**(1).** $|V| = N + 1 \ge \operatorname{R}_r(3)$이므로 [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (iv)에 의해 $|A| = 3$이고 어떤 $q \in C$의 색 $q$로 동질인 $A \subseteq V$가 있다. $A$의 원소를 크기순으로 $i < j < l$이라 하고
$$
\begin{gathered}
x = j - i, \quad y = l - j, \\
z = l - i
\end{gathered}
$$
로 둔다. 셋은 모두 $\{1, \dots, N\}$의 원소이고 $x + y = z$이며, $(\ast)$에 의해 $c(x) = c(y) = c(z) = q$이다.

**(2).** 색이 같은 합이 없는 함수 $\{1, \dots, N\} \to \{1, \dots, r\}$이 있는 자연수 $N$ 전체의 집합을 $T$라 하자.

$1 \in T$이다. $\{1\}$의 원소 $x$, $y$, $z$는 모두 $1$이고 $1 + 1 \ne 1$이므로, 값이 늘 $1$인 함수에 색이 같은 합이 없기 때문이다.

$N \in T$이면 $C = \{1, \dots, r\}$인 (1)의 결론이 거짓이므로 $N < \operatorname{R}_r(3) - 1$, 곧 $N \le \operatorname{R}_r(3) - 2$이다. $T$는 공집합이 아니고 $T$의 모든 원소가 $\operatorname{R}_r(3) - 2$ 이하이므로 [[well-ordering-principle]]의 (나)에 의해 $T$에 가장 큰 원소 $M$이 있다. $\operatorname{Sch}(r) = M$이고 $1 \le M \le \operatorname{R}_r(3) - 2$이다. [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (3)에 의해 $\operatorname{R}_r(3) \le 3 \cdot r!$이므로 (ii)가 성립한다.

(i)을 보이자. $N \in T$이면 $N \le M$이다. 거꾸로 $N$이 $N \le M$인 자연수라 하자. 색이 같은 합이 없는 함수 $c : \{1, \dots, M\} \to \{1, \dots, r\}$을 잡고 $c$를 $\{1, \dots, N\}$으로 [[adding-or-removing-an-element|제한]]한다. 제한한 함수의 색이 같은 합은 $c$의 색이 같은 합이기도 하므로, 제한한 함수에도 색이 같은 합이 없다. 따라서 $N \in T$이다.

**(3).** $|V| = N + 1 \ge \operatorname{R}_r(4)$이므로 [[multicolor-ramsey-theorem|여러 색의 램지 정리]]의 (1)의 (iv)에 의해 $|A| = 4$이고 어떤 $q \in C$의 색 $q$로 동질인 $A \subseteq V$가 있다. $A$의 원소를 크기순으로 $i < j < l < m$이라 하자.

$j - i \ne l - j$이면 $x = j - i$, $y = l - j$, $z = l - i$로 둔다. $j - i = l - j$이면
$$
\begin{gathered}
x = j - i, \quad y = m - j, \\
z = m - i
\end{gathered}
$$
로 둔다. 이때 $y = m - j > l - j = x$이다. 두 경우 모두 $x \ne y$이고 $x + y = z$이며, $(\ast)$에 의해 세 수의 색은 모두 $q$이다. $x$와 $y$가 양수이므로 $z = x + y$는 $x$보다도 $y$보다도 크다. 따라서 $x$, $y$, $z$는 모두 다르다.

**(4).** $N$을 $N \ge \operatorname{R}_r(4) - 1$인 자연수, 예컨대 $N = \operatorname{R}_r(4)$로 두고 $c$를 $\{1, \dots, N\}$으로 제한한 함수에 (3)을 쓴다. 제한한 함수의 색이 같은 합은 $c$의 색이 같은 합이다.
:::

## 예시와 반례

:::example[짝수와 홀수로 칠한 여섯 점]
$r = 2$이고 $c(d)$를 $d$가 홀수이면 $1$, 짝수이면 $2$로 정합시다. $\operatorname{R}_2(3) = 6$이므로 $N = 5$이면 (1)을 쓸 수 있습니다. 점 $1, 2, \dots, 6$의 쌍에 거리의 색을 주면, 짝홀이 다른 두 점은 색 $1$, 짝홀이 같은 두 점은 색 $2$입니다. $\{2, 4, 6\}$은 색 $2$로 동질이고 세 거리는 $2$, $2$, $4$입니다. 곧 $2 + 2 = 4$를 얻습니다. $\{1, 3, 5\}$도 같은 합을 줍니다.
:::

:::example[한 가지 색]
$r = 1$이면 모든 수의 색이 같습니다. $\operatorname{R}_1(3) = 3$이므로 (1)은 $N \ge 2$를 요구하고, 실제로 $1 + 1 = 2$입니다. $N = 1$이면 $1 + 1$이 구간 밖이므로 색이 같은 합이 없습니다. 그래서 $\operatorname{Sch}(1) = 1$입니다. $\operatorname{R}_1(4) = 4$이므로 (3)은 $N \ge 3$을 요구하고, 이때 $1 + 2 = 3$이 있습니다. $N = 2$에서는 서로 다른 두 수의 합이 $3$뿐이어서 (3)의 결론이 성립하지 않습니다.
:::

:::counterexample[합이 나올 색을 미리 정하기]
홀수를 색 $1$, 짝수를 색 $2$로 칠하면 색 $1$인 두 수의 합은 짝수입니다. 그러므로 색 $1$인 색이 같은 합은 없습니다. 정리는 어떤 색에서 나온다고만 말하며, 바라는 색에서 나온다고 말하지 않습니다.
:::

:::counterexample[x = y 인 합을 바라기]
(3)과 (4)는 $x \ne y$인 합을 줍니다. 거꾸로 $x = y$인 합, 곧 색이 같은 $x$와 $2x$를 늘 얻을 수는 없습니다. 자연수 $n$은 $n = 2^a m$($m$은 홀수, $a \ge 0$)의 꼴로 하나의 방법으로 쓰이므로([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 5), $a$가 짝수이면 $1$, 홀수이면 $2$로 칠할 수 있습니다. $x = 2^a m$이면 $2x = 2^{a+1} m$이므로 $x$와 $2x$의 색은 늘 다릅니다. 이 색칠에서도 $1 + 3 = 4$는 세 수의 색이 모두 $1$인 합입니다.
:::

:::counterexample[수마다 다른 색]
$c(n) = n$이면 $c(x) = c(z)$에서 $x = z$이고, $x + y = z$이려면 $y = 0$이어야 합니다. $0$은 자연수가 아니므로 색이 같은 합이 없습니다. 색이 유한 개라는 가정이 필요합니다. 또 $0$까지 칠하기로 하면 $0 + 0 = 0$이 늘 색이 같은 합이 되어 정리가 할 말이 없어집니다.
:::

## 역사와 맥락

디 나소와 루페리 발리니의 논문은 이 정리를 방정식에 관한 이런 종류의 첫 예로 소개하면서, 1916년에 나온 슈어의 결과라고 적습니다. 그 논문의 참고문헌에 따르면 슈어의 논문은 합동식 $x^m + y^m \equiv z^m \pmod p$에 관한 것입니다. 또 슈어의 원래 정리는 자연수 전체가 아니라 유한한 구간을 칠하는 꼴이었다고 합니다.

## 확인 질문

:::check[$\{1, 4\}$를 색 $1$, $\{2, 3\}$을 색 $2$로 칠한 함수에는 색이 같은 합이 없습니다. 이것에서 $\operatorname{R}_2(3) \ge 6$을 얻을 수 있습니까?]
얻을 수 있습니다. $1 + 1 = 2$, $1 + 4 = 5$, $4 + 4 = 8$, $2 + 2 = 4$, $2 + 3 = 5$, $3 + 3 = 6$ 가운데 두 수와 같은 색인 합은 없으므로 $\operatorname{Sch}(2) \ge 4$이고, (2)의 (ii)에서 $\operatorname{R}_2(3) \ge \operatorname{Sch}(2) + 2 \ge 6$입니다. 증명의 말로 옮기면, 점 $1, \dots, 5$의 쌍을 거리가 $1$이나 $4$이면 색 $1$, $2$나 $3$이면 색 $2$로 칠한 것에는 동질인 세 점이 없습니다.
:::

:::check[$c : \mathbb{N} \to C$이고 $C$의 원소가 $r$개일 때, 색이 같은 합이 무한히 많다는 것을 (4)에서 얻으려면 어떻게 합니까?]
자연수 $m$마다 $c_m(k) = c(mk)$로 정한 함수 $c_m : \mathbb{N} \to C$에 (4)를 씁니다. $c_m$의 색이 같은 합 $x$, $y$, $z$를 얻으면 $mx + my = mz$이고 세 수 $mx$, $my$, $mz$의 $c$에 의한 색이 같습니다. 이 합의 수는 모두 $m$ 이상입니다. $m$을 얼마든지 크게 잡을 수 있으므로 색이 같은 합은 유한 개일 수 없습니다.
:::
