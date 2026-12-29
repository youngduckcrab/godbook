---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[두 조각 a와 bb로 만든 단어]
$\Sigma = \{a, b\}$이고 $L = \{a, bb\}$라 하자.

1. $L^2$의 원소를 모두 적어라.
2. $L^{\star}$의 원소 가운데 길이가 $4$인 것을 모두 적어라.
3. $abbba \notin L^{\star}$임을 보여라.
:::

:::solution
[[formal-language|언어와 언어의 연산]]의 (1)에 의해 $L^n$의 원소는 정확히 $L$의 단어 $n$개를 차례로 이은 것이고, $L^{\star}$의 원소는 그런 $n \ge 0$이 있는 단어이다.

**1.** 첫째 조각과 둘째 조각을 따로 고르면
$$
L^2 = \{aa,\ abb,\ bba,\ bbbb\}
$$
이다.

**2.** 언어와 언어의 연산의 (5)(ii)에 의해 이은 단어의 길이는 조각의 길이의 합이다. $a$를 $i$개, $bb$를 $j$개 써서 길이가 $4$이려면 $i + 2j = 4$이므로 $(i, j)$는 $(4, 0)$, $(2, 1)$, $(0, 2)$ 가운데 하나이다. 조각을 늘어놓는 순서까지 적으면 차례로

- $aaaa$
- $aabb$, $abba$, $bbaa$
- $bbbb$

이고, 모두 다섯 개이다.

**3.** $abbba \in L^{\star}$라 하자. 언어와 언어의 연산의 (3)에 의해 $abbba = uv$인 $u \in L - \{\varepsilon\}$과 $v \in L^{\star}$가 있다. 첫 글자가 $a$이므로 $u = a$이고 $v = bbba$이다. $v \ne \varepsilon$이므로 다시 (3)을 쓰면 $v = u'v'$이고, 첫 글자가 $b$이므로 $u' = bb$, $v' = ba \in L^{\star}$이다. 또 (3)을 쓰면 $ba$의 첫 조각은 $b$로 시작하는 $L$의 단어 $bb$여야 하는데, $ba$는 $bb$로 시작하지 않는다. 모순이므로 $abbba \notin L^{\star}$이다.
:::

:::exercise[전이표를 읽고 언어 알아내기]
$\Sigma = \{a, b\}$ 위의 결정적 유한 오토마톤 $\mathcal{A}$의 전이표가 다음과 같다. 처음 상태와 하나뿐인 끝 상태는 $0$이다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $0$ | $1$ | $2$ |
| $1$ | $2$ | $0$ |
| $2$ | $0$ | $1$ |

1. $abbab$를 읽을 때 지나는 상태를 차례로 적고, 받아들이는지 답하라.
2. $\mathcal{A}$가 단어 $w$를 받아들이는 것은 정확히 $|w|_a - |w|_b$가 $3$의 배수일 때임을 보여라.
:::

:::solution
**1.** 표를 따라가면 상태는 $0, 1, 0, 2, 0, 2$이다. 마지막 상태 $2$는 끝 상태가 아니므로 $abbab$를 받아들이지 않는다.

**2.** 단어 $w$마다 $|w|_a - |w|_b$를 $3$으로 나눈 나머지를 $s(w)$라 하자([[division-theorem|나눗셈 정리]]). $s(w) \in \{0, 1, 2\}$이고 $s(\varepsilon) = 0$이다. $a$를 하나 더 읽으면 $|w|_a - |w|_b$가 $1$ 커지므로 $s(wa)$는 $s(w) + 1$을 $3$으로 나눈 나머지이고, $s(w) = 0, 1, 2$에서 차례로 $1, 2, 0$이다. $b$를 하나 더 읽으면 $1$ 작아지므로 $s(wb)$는 $s(w) - 1$을 $3$으로 나눈 나머지이고, 차례로 $2, 0, 1$이다. 두 열이 모두 표와 같다. 곧 모든 $w$와 $c \in \Sigma$에서 $s(wc) = \delta(s(w), c)$이다.

[[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (5)에 의해 $w$를 읽은 뒤의 상태는 $s(w)$이고, $w$가 받아들여지는 것은 정확히 $s(w) = 0$일 때이다. 이것은 $|w|_a - |w|_b$가 $3$의 배수라는 것이다. 1의 $abbab$에서는 $2 - 3 = -1$이고 $-1 = (-1) \cdot 3 + 2$이므로 상태가 $2$인 것과 맞는다.
:::

:::exercise[같은 글자가 이어지지 않는 단어]
$\Sigma = \{a, b\}$에서 $aa$도 $bb$도 품지 않는 단어 전체의 언어를 $L$이라 하자.

1. $L$을 받아들이는 상태가 $4$개인 결정적 유한 오토마톤의 전이표를 적고, 그 오토마톤이 $L$을 받아들인다는 것을 증명하라.
2. $m \ge 0$마다 $L$의 단어 가운데 길이가 $m$인 것은 몇 개인가?
:::

:::solution
**1.** 상태를 $e$, $A$, $B$, $X$로 하고, 처음 상태를 $e$, 끝 상태를 $e$, $A$, $B$로 한다.

| 상태 | $a$ | $b$ |
|---|---|---|
| $e$ | $A$ | $B$ |
| $A$ | $X$ | $B$ |
| $B$ | $A$ | $X$ |
| $X$ | $X$ | $X$ |

단어 $w$에 대하여 $s(w)$를 다음으로 정한다. $w = \varepsilon$이면 $e$, $w \ne \varepsilon$이고 $w \in L$이면 끝 글자가 $a$일 때 $A$, $b$일 때 $B$, $w \notin L$이면 $X$이다. $\varepsilon$은 $aa$나 $bb$를 품지 않으므로 네 경우 가운데 정확히 하나가 성립한다.

$s(wc) = \delta(s(w), c)$임을 $c \in \Sigma$에 대해 확인한다.

- $w = \varepsilon$이면 $wc = c$는 $L$의 단어이고 끝 글자가 $c$이므로 $e$의 행과 맞는다.
- $w \ne \varepsilon$이고 $w \in L$이라 하자. $wc$에서 이웃한 두 글자는 $w$에서 이웃한 두 글자이거나, $w$의 끝 글자와 $c$이다. 따라서 $c$가 $w$의 끝 글자와 같으면 $wc \notin L$이고, 다르면 $wc \in L$이고 끝 글자가 $c$이다. $A$와 $B$의 행과 맞는다.
- $w \notin L$이면 $w$가 품는 $aa$나 $bb$를 $wc$도 품으므로 $wc \notin L$이다. $X$의 행과 맞는다.

[[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (5)에 의해 이 오토마톤이 받아들이는 단어는 정확히 $s(w) \ne X$인 $w$, 곧 $L$의 단어이다.

**2.** $m = 0$이면 $\varepsilon$ 하나이므로 $1$개이다. $m \ge 1$이면 $2$개이다. 첫 글자를 고르는 방법은 두 가지이고, 그 뒤의 글자는 모두 바로 앞 글자와 달라야 하므로 하나씩 정해진다. 그렇게 정한 단어는 이웃한 글자가 모두 다르므로 실제로 $L$의 단어이다. 첫 글자가 다르므로 두 단어는 서로 다르다.
:::

:::exercise[이어 붙이기가 교집합에 분배되는 경우]
$\Sigma$가 알파벳이고 $K, L, M \subseteq \Sigma^*$라 하자. $K$의 서로 다른 두 단어 가운데 하나가 다른 것의 앞부분인 일이 없다고 하자.

1. $K(L \cap M) = KL \cap KM$임을 보여라.
2. $K$에 대한 조건을 빼면 등식이 깨질 수 있음을, $\varepsilon \notin K$인 $K$로 보여라.
:::

:::solution
**1.** [[laws-of-language-operations|언어 연산의 법칙]]의 (3)에 의해 $K(L \cap M) \subseteq KL \cap KM$이다. 거꾸로 $w \in KL \cap KM$이라 하자. $w = ks = k't$인 $k, k' \in K$, $s \in L$, $t \in M$이 있다. [[string-of-symbols|기호열]]의 (5)(iii)에 의해 $k$가 $k'$의 앞부분이거나 $k'$이 $k$의 앞부분이다. $K$의 조건에 의해 $k = k'$이다. 그러면 $ks = kt$이므로 기호열의 (3)(iv)의 소거에 의해 $s = t$이고, 이 단어는 $L \cap M$의 원소이다. 따라서 $w = ks \in K(L \cap M)$이다. $K = \emptyset$이면 두 쪽이 모두 $\emptyset$이고, 위의 논증은 이 경우에도 맞다(잡을 $w$가 없다).

**2.** 서로 다른 글자 $a$, $b$에 대하여 $K = \{a, ab\}$, $L = \{bb\}$, $M = \{b\}$라 하자. $a$는 $ab$의 앞부분이므로 조건을 만족하지 않는다.
$$
\begin{aligned}
KL &= \{abb,\ abbb\}, \\
KM &= \{ab,\ abb\}
\end{aligned}
$$
이므로 $KL \cap KM = \{abb\}$이다. 그런데 $L \cap M = \emptyset$이므로 [[formal-language|언어와 언어의 연산]]의 (6)에 의해 $K(L \cap M) = \emptyset$이다. $abb$는 $a \cdot bb$로도 $ab \cdot b$로도 나뉜다.
:::

:::exercise[별 안에 별이 있는 식 풀기]
$\Sigma$가 알파벳이고 $L, M \subseteq \Sigma^*$라 하자.

1. $(L^{\star}M)^{\star}L^{\star} = (L \cup M)^{\star}$임을 보여라.
2. $(L^{\star}M)^{\star} = \{\varepsilon\} \cup (L \cup M)^{\star}M$임을 보여라.
:::

:::solution
[[laws-of-language-operations|언어 연산의 법칙]]을 "법칙"으로 줄여 부른다.

**1.** $K = (L^{\star}M)^{\star}L^{\star}$, $U = (L \cup M)^{\star}$로 두자.

*$K \subseteq U$.* 법칙의 (8)에 의해 $L^{\star} \subseteq U$이다. $M \subseteq L \cup M \subseteq U$이고, [[formal-language|언어와 언어의 연산]]의 (4)에 의해 $U$의 두 단어를 이은 것은 $U$의 단어이므로 $L^{\star}M \subseteq U$이다. 법칙의 (8)과 (5)에 의해 $(L^{\star}M)^{\star} \subseteq U^{\star} = U$이다. $K$의 단어는 $(L^{\star}M)^{\star}$의 단어와 $L^{\star}$의 단어를 이은 것이므로 $U$의 단어이다.

*$U \subseteq K$.* 모든 $n \ge 0$에서 $(L \cup M)^n \subseteq K$임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $n = 0$이면 $(L \cup M)^0 = \{\varepsilon\}$이고, $\varepsilon$은 $(L^{\star}M)^{\star}$과 $L^{\star}$의 원소이므로 $\varepsilon = \varepsilon\varepsilon \in K$이다. $(L \cup M)^n \subseteq K$라 하면 법칙의 (8)과 (2)에 의해
$$
\begin{aligned}
(L \cup M)^{n+1} &\subseteq K(L \cup M) \\
&= KL \cup KM
\end{aligned}
$$
이다. 이제 법칙의 (1)로 괄호를 옮긴다. 법칙의 (5)에 의해 $L^{\star}L \subseteq L^{\star}$이므로
$$
KL = (L^{\star}M)^{\star}(L^{\star}L) \subseteq K
$$
이다. 또 $KM = (L^{\star}M)^{\star}(L^{\star}M)$이고, 같은 (5)를 언어 $L^{\star}M$에 쓰면 이것은 $(L^{\star}M)^{\star}$의 부분집합이다. $\varepsilon \in L^{\star}$이므로 $(L^{\star}M)^{\star} = (L^{\star}M)^{\star}\{\varepsilon\} \subseteq K$이다. 따라서 $(L \cup M)^{n+1} \subseteq K$이다. $U$는 $(L \cup M)^n$들의 합집합이므로 $U \subseteq K$이다.

**2.** 법칙의 (5)를 언어 $L^{\star}M$에 쓰고 1을 쓰면
$$
\begin{aligned}
(L^{\star}M)^{\star} &= \{\varepsilon\} \cup (L^{\star}M)^{\star}(L^{\star}M) \\
&= \{\varepsilon\} \cup \bigl((L^{\star}M)^{\star}L^{\star}\bigr)M \\
&= \{\varepsilon\} \cup (L \cup M)^{\star}M
\end{aligned}
$$
이다. 예를 들어 $L = \{a\}$, $M = \{b\}$이면 왼쪽은 "$a$ 몇 개 뒤에 $b$ 하나"인 덩어리를 이은 것이고, 오른쪽은 빈 단어와 $b$로 끝나는 $\{a, b\}$ 위의 단어 전체이다.
:::

:::exercise[정규언어만큼만 다른 두 언어]
$\Sigma$가 알파벳이고 $L, M \subseteq \Sigma^*$라 하자.

1. $L - M$과 $M - L$이 둘 다 정규언어이면, $L$이 정규언어인 것은 정확히 $M$이 정규언어일 때임을 보여라.
2. 정규언어가 아닌 언어에 단어를 유한 개 더하거나 빼서 정규언어로 만들 수 있는가?
:::

:::solution
**1.** 단어 $w \in L$은 $M$에 들거나 들지 않는다. $M$에 드는 $L$의 단어 전체는 $L \cap M = M - (M - L)$이므로
$$
L = \bigl(M - (M - L)\bigr) \cup (L - M)
$$
이다. $M$이 정규언어이면 $M - L$과 $L - M$도 정규언어이므로, [[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (3)에 의해 오른쪽은 정규언어이다. 가정은 $L$과 $M$을 맞바꾸어도 같으므로, $L$이 정규언어이면 $M = \bigl(L - (L - M)\bigr) \cup (M - L)$도 정규언어이다.

**2.** 만들 수 없다. $L$이 정규언어가 아니고, $M$이 $L$에 유한 개의 단어를 더하고 유한 개의 단어를 뺀 언어라 하자. $M - L$의 단어는 모두 더한 단어이고 $L - M$의 단어는 모두 뺀 단어이므로 두 언어는 유한 언어이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). [[finite-languages-are-regular|유한 언어는 정규언어이다]]의 (1)에 의해 둘 다 정규언어이다. $M$이 정규언어이면 1에 의해 $L$도 정규언어가 되어 가정에 어긋난다.
:::

:::exercise[길이가 짝수인 단어 찾기]
$\mathcal{A}$가 $\Sigma$ 위의 상태가 $n$개인 결정적 유한 오토마톤이라 하자.

1. $L(\mathcal{A})$에 길이가 짝수인 단어가 있으면, 길이가 짝수이고 $2n$보다 작은 단어가 있음을 보여라.
2. $n = 3$일 때 1의 "$2n$보다 작은"을 "$2n - 2$보다 작은"으로 바꿀 수 없음을 보여라.
:::

:::solution
**1.** 상태가 $0$, $1$이고, 처음 상태와 하나뿐인 끝 상태가 $0$이며, 글자를 하나 읽을 때마다 상태가 바뀌는 오토마톤을 $\mathcal{B}$라 하자. $s(w)$를 $|w|$를 $2$로 나눈 나머지로 두면 $s(\varepsilon) = 0$이고 글자를 하나 더 읽을 때마다 나머지가 바뀌므로, [[deterministic-finite-automaton|결정적 유한 오토마톤]]의 (5)에 의해 $L(\mathcal{B})$는 길이가 짝수인 단어 전체이다.

[[boolean-operations-on-regular-languages|정규언어의 여집합과 교집합]]의 (2)에 의해 $L(\mathcal{A}) \cap L(\mathcal{B})$를 받아들이는 상태가 $2n$개인 오토마톤이 있다. 가정에 의해 이 언어는 공집합이 아니다. [[short-words-decide-regular-languages|짧은 단어로 정규언어 판정하기]]의 (2)(i)에 의해 이 언어에는 길이가 $2n$보다 작은 단어가 있고, 그것이 찾던 단어이다.

**2.** $2n - 2 = 4$이므로, 상태가 $3$개이고 받아들이는 짝수 길이의 단어가 모두 길이 $4$ 이상인 오토마톤을 찾으면 된다. $\Sigma = \{a\}$, 상태를 $0, 1, 2$로 하고 $a$를 읽으면 $0$에서 $1$, $1$에서 $2$, $2$에서 $0$으로 가며, 처음 상태가 $0$, 끝 상태가 $1$ 하나라 하자. $a^i$를 읽은 뒤의 상태는 $i = 0, 1, 2, 3, 4$에서 차례로 $0, 1, 2, 0, 1$이다. $\varepsilon$과 $a^2$은 받아들여지지 않고 $a^4$은 받아들여진다. 따라서 길이가 짝수인 가장 짧은 단어는 길이가 $4$이고, 길이가 $4$보다 작은 것은 없다.
:::
