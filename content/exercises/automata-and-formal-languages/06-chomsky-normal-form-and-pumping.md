---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[세 단계로 고치기]
$\Sigma = \{a, b, c\}$ 위의 문법
$$
G : \ S \to aTb \mid T, \qquad T \to cT \mid \varepsilon
$$
의 시작 변수는 $S$이다.

1. $L(G)$를 구하라.
2. [[chomsky-normal-form|촘스키 정규형]]의 구성에 나오는 $G_1$, $G_2$, $G_3$의 규칙을 차례로 모두 적어라.
3. $G_3$에서 $accb$로 가는 유도를 하나 적고, 걸음의 수가 [[trees-in-chomsky-normal-form|촘스키 정규형의 유도 나무]]의 (1)과 맞는지 확인하라.
:::

:::solution
**1.** $L_T(G) = \{c^n : n \ge 0\}$이고
$$
\begin{aligned}
L(G) = {}&\{c^n : n \ge 0\} \\
&\cup \{ac^nb : n \ge 0\}
\end{aligned}
$$
이다. 오른쪽의 두 집합을 $K_T$, $K_S$로 두면 $\{a\}K_T\{b\} \subseteq K_S$, $K_T \subseteq K_S$, $\{c\}K_T \subseteq K_T$, $\varepsilon \in K_T$이므로 [[splitting-a-derivation|유도를 나누기]]의 (4)에 의해 $\subseteq$이다. 거꾸로 $T \to cT$를 $n$번, $T \to \varepsilon$을 한 번 쓰면 $T \Rightarrow^{*} c^n$이고, $S \to T$와 $S \to aTb$로 두 꼴의 단어를 얻는다.

**2.** 긴 규칙이 $S \to aTb$ 하나이므로 $Z_{r,2}$를 $Z$로 쓴다. 글자의 변수를 $T_a$, $T_b$, $T_c$로 쓰면 다음과 같다. 세 문법에는 모두 $T_a \to a$, $T_b \to b$, $T_c \to c$가 더 있다.

| 단계 | $S$ | $Z$ | $T$ |
|---|---|---|---|
| $G_1$ | $T_aZ \mid T$ | $TT_b$ | $T_cT \mid \varepsilon$ |
| $G_2$ | $T_aZ \mid T$ | $TT_b \mid T_b$ | $T_cT \mid T_c$ |
| $G_3$ | $T_aZ \mid T_cT \mid c$ | $TT_b \mid b$ | $T_cT \mid c$ |

$G_1$에서 빈 단어를 만드는 변수는 $T$와 $S$이다. $G_2$는 오른쪽에서 $T$를 지운 규칙을 더하고 빈 규칙을 버린 것이다. $G_2$에서 변수 하나로 가는 규칙은 $S \to T$, $Z \to T_b$, $T \to T_c$이다. $S$에서는 이런 규칙을 이어서 $T$와 $T_c$에 이르므로 $S$는 $T_cT$와 $c$를 물려받는다. $L(G_3) = L(G) - \{\varepsilon\}$이다.

**3.** 유도는
$$
\begin{aligned}
S &\Rightarrow T_aZ \Rightarrow aZ \Rightarrow aTT_b \\
&\Rightarrow aT_cTT_b \Rightarrow acTT_b \\
&\Rightarrow accT_b \Rightarrow accb
\end{aligned}
$$
로 $7$걸음이고, $2 \cdot 4 - 1 = 7$과 맞는다.
:::

:::exercise[길이가 3의 배수인 단어만 남기기]
$\Sigma = \{a, b, c\}$ 위의 문법 $G : S \to aSb \mid c$와, 상태가 $0, 1, 2$이고 글자를 하나 읽을 때마다 상태가 $0 \to 1 \to 2 \to 0$으로 바뀌며 처음 상태와 끝 상태가 $0$인 오토마톤 $\mathcal{A}$를 생각한다.

1. [[intersection-with-a-regular-language|문맥자유언어와 정규언어의 교집합]]의 문법 $G_{\mathcal{A}}$의 규칙을 모두 적어라. 규칙은 몇 개인가?
2. $S'$에서 시작한 유도에 나올 수 있는 변수만 남겨 문법을 다시 적고, 그것으로 $L(G_{\mathcal{A}})$를 구하라.
3. 2의 답을 $L(G)$의 단어의 길이를 세는 방법으로 확인하라.
:::

:::solution
상태의 덧셈과 뺄셈은 $3$으로 나눈 나머지로 한다.

**1.** 시작 규칙은 $S' \to [0, S, 0]$ 하나이다. $S \to aSb$의 상태열은 $p$, $p + 1$, $q$, $q + 1$이므로 $p, r \in \{0, 1, 2\}$마다
$$
[p, S, r] \to a[p + 1, S, r - 1]b
$$
가 하나씩 있어 $9$개이고, $S \to c$에서 $[p, S, p + 1] \to c$가 $3$개 나온다. 모두 $13$개이다.

**2.** $[0, S, 0]$에서 시작하면 $[1, S, 2]$, $[2, S, 1]$, 다시 $[0, S, 0]$으로 이어지고 다른 변수는 나오지 않는다. $c$로 끝나는 규칙은 $r = p + 1$일 때뿐이므로 셋 가운데 $[1, S, 2]$에만 있다. 남는 규칙은
$$
\begin{aligned}
S' &\to [0, S, 0], \\
[0, S, 0] &\to a[1, S, 2]b, \\
[1, S, 2] &\to a[2, S, 1]b \mid c, \\
[2, S, 1] &\to a[0, S, 0]b
\end{aligned}
$$
이다. $S' \to [0, S, 0]$ 뒤에 $a$와 $b$를 한 쌍 붙이면 $[1, S, 2]$에 이른다. 거기서 끝내거나 세 쌍을 더 붙여 $[1, S, 2]$로 돌아온다. 따라서
$$
L(G_{\mathcal{A}}) = \{a^{3k+1}cb^{3k+1} : k \ge 0\}
$$
이다.

**3.** $L(G) = \{a^ncb^n : n \ge 0\}$이고 $|a^ncb^n| = 2n + 1$이다. $L(\mathcal{A})$는 길이가 $3$의 배수인 단어 전체이다. $n = 3k, 3k + 1, 3k + 2$에서 $2n + 1$은 차례로 $6k + 1$, $6k + 3$, $6k + 5$이므로 $3$의 배수인 것은 $n = 3k + 1$일 때뿐이다. 문맥자유언어와 정규언어의 교집합의 (2)와 맞는다.
:::

:::exercise[거꾸로 읽은 닫힘]
$L$과 $M$이 알파벳 $\Sigma$ 위의 언어이고 $R$가 $\Sigma$ 위의 정규언어라 하자. 다음 말이 늘 참이면 증명하고, 아니면 반례를 들어라.

1. $L \cup M$과 $L \cap M$이 문맥자유언어이면 $L$은 문맥자유언어이다.
2. $L^{\star}$가 문맥자유언어이면 $L$은 문맥자유언어이다.
3. $\operatorname{rev}(L)$이 문맥자유언어이면 $L$은 문맥자유언어이다.
4. $R$가 무한집합이고 $L \cap R$가 문맥자유언어이면 $L$은 문맥자유언어이다.
5. $L \cap R$와 $L - R$가 문맥자유언어이면 $L$은 문맥자유언어이다.
:::

:::solution
$U = \{a^{n^2} : n \ge 0\}$은 [[languages-that-are-not-context-free|문맥자유가 아닌 언어]]의 (4)에 의해 문맥자유언어가 아니다.

**1.** 거짓이다. $\Sigma = \{a\}$, $L = U$, $M = \{a\}^* - U$로 두면 $L \cup M = \{a\}^*$이고 $L \cap M = \emptyset$이다. $\{a\}^*$은 규칙이 $S \to aS \mid \varepsilon$인 문법이 만들고 $\emptyset$은 유한 언어이므로 둘 다 문맥자유언어이다.

**2.** 거짓이다. $L = U$이면 $a = a^{1^2} \in U$이므로 $U^{\star} = \{a\}^*$이다.

**3.** 참이다. $\operatorname{rev}(\operatorname{rev}(L)) = L$이므로 [[operations-on-context-free-languages|문맥자유언어의 합집합, 이어 붙이기, 별, 대입]]의 (4)를 $\operatorname{rev}(L)$에 쓰면 된다.

**4.** 거짓이다. $\Sigma = \{a, b\}$, $L = U \cup \{b\}^{\star}$, $R = \{b\}^{\star}$로 두면 $R$는 무한한 정규언어이고 $L \cap R = \{b\}^{\star}$이다. 이것은 문맥자유언어이다. 그런데 $L \cap \{a\}^{\star} = U$이므로, $L$이 문맥자유언어라면 [[intersection-with-a-regular-language|문맥자유언어와 정규언어의 교집합]]의 (3)에 의해 $U$도 문맥자유언어가 되어 어긋난다.

**5.** 참이다. $L = (L \cap R) \cup (L - R)$이므로 문맥자유언어의 합집합, 이어 붙이기, 별, 대입의 (3)을 쓴다. 이 방향에는 $R$가 정규언어라는 것도 필요하지 않다.
:::

:::exercise[차례로 커지는 세 덩어리]
$a, b, c$가 서로 다른 글자이고
$$
L = \{a^ib^jc^k : 0 \le i \le j \le k\}
$$
라 하자.

1. [[pumping-lemma-for-context-free-languages|문맥자유언어의 펌핑 보조정리]]로 $L$이 문맥자유언어가 아님을 보여라.
2. $p \ge 1$이고 $w = a^pb^pc^p$라 하자. $w = uvxyz$, $|vxy| \le p$, $vy \ne \varepsilon$이면서 $i \ge 1$인 모든 $i$에서 $uv^ixy^iz \in L$인 나누기를 하나 들어라. 또 같은 두 조건을 만족하면서 $uxz \in L$인 나누기를 하나 들어라. 1의 증명에 $i = 0$과 $i = 2$가 모두 쓰이는 까닭을 말하라.
:::

:::solution
$L$의 단어에서는 $a$의 개수가 $b$의 개수 이하이고, $b$의 개수가 $c$의 개수 이하이다. 증명에는 이 개수의 조건만 쓴다.

**1.** $L$이 문맥자유언어라 하고 펌핑 보조정리의 (2)의 $p \ge 1$을 잡는다. $w = a^pb^pc^p \in L$은 길이가 $3p \ge p$이므로 $w = uvxyz$, $|vxy| \le p$, $vy \ne \varepsilon$이고 모든 $i \ge 0$에서 $uv^ixy^iz \in L$인 나누기가 있다. $w$에서 $a$와 $c$가 모두 나오는 부분단어는 $b^p$를 통째로 품으므로 길이가 $p + 2$ 이상이다. 따라서 $vxy$에는 $a$가 없거나 $c$가 없다.

- *$vy$에 $a$가 없을 때.* $i = 0$으로 둔다. $uxz$에는 $a$가 $p$개 있다. $vy \ne \varepsilon$이므로 $b$나 $c$가 하나 이상 지워져 $b$의 개수나 $c$의 개수가 $p$보다 작다. $L$의 단어에서는 $a$의 개수가 다른 두 글자의 개수 이하이므로 $uxz \notin L$이다.
- *$vy$에 $a$가 있을 때.* $vxy$에 $a$가 있으므로 $c$가 없다. $i = 2$로 둔다. $uv^2xy^2z$에는 $a$가 $p + 1$개 이상이고 $c$는 $p$개이므로 이 단어는 $L$의 원소가 아니다.

두 경우 모두 어긋난다.

**2.** 앞의 것은 $u = a^pb^p$, $v = c$, $x = y = \varepsilon$, $z = c^{p-1}$이다. $i \ge 1$이면 $uv^ixy^iz = a^pb^pc^{p-1+i} \in L$이다. 뒤의 것은 $u = \varepsilon$, $v = a$, $x = y = \varepsilon$, $z = a^{p-1}b^pc^p$이고 $uxz = a^{p-1}b^pc^p \in L$이다. 앞의 나누기는 $i = 0$일 때만, 뒤의 나누기는 $i \ge 2$일 때만 $L$을 벗어난다. 펌핑 보조정리는 어느 나누기를 줄지 말하지 않으므로, 늘리는 것과 지우는 것 가운데 하나만으로는 모든 나누기를 다룰 수 없다.
:::

:::exercise[길이 속의 등차수열]
1. $L$이 무한한 문맥자유언어이면, 수 $s \ge 0$과 $d \ge 1$이 있어 모든 $i \ge 0$에서 길이가 $s + id$인 $L$의 단어가 있음을 보여라.
2. $\{a^q : q \text{는 소수}\}$가 문맥자유언어가 아님을 보여라.
3. $\{a^{2^n} : n \ge 0\}$이 문맥자유언어가 아님을 보여라.
4. 무한한 언어 $L$에 1의 $s$와 $d$가 있으면 $L$은 문맥자유언어인가?
:::

:::solution
**1.** [[pumping-lemma-for-context-free-languages|문맥자유언어의 펌핑 보조정리]]의 (2)의 $p$를 잡는다. 길이가 $p$보다 작은 단어는 유한 개이고 $L$은 무한집합이므로 $|w| \ge p$인 $w \in L$이 있다. 보조정리의 나누기 $w = uvxyz$에서 $s = |uxz|$, $d = |vy|$로 두면 $d \ge 1$이고, $uv^ixy^iz \in L$의 길이는 $s + id$이다.

**2.** 문맥자유언어라 하자. 소수가 유한 개뿐이라면 그것을 $q_1, \dots, q_n$으로 늘어놓을 수 있고($2$가 소수이므로 $n \ge 1$이다), 이것은 [[infinitely-many-primes|소수는 무한히 많다]]에 어긋난다. 따라서 이 언어는 무한집합이다. 1의 $s$와 $d$를 잡으면 모든 $i \ge 0$에서 $s + id$는 소수이다. $i = 0$에서 $s$는 소수이므로 $s \ge 2$이다. $i = s$에서 $s + sd = s(1 + d)$이고 $1 + d \ge 2$이므로, $s$는 $1$도 아니고 $s(1 + d)$ 자신도 아닌 약수이다. $s(1 + d)$가 소수라는 것에 어긋난다.

**3.** 이 언어도 무한집합이다. 문맥자유언어라 하고 1의 $s$와 $d$를 잡으면 모든 $s + id$는 $2$의 거듭제곱이고, 특히 $s \ge 1$이다. $s + d = 2^k$, $s + 2d = 2^l$이라 하면 $k < l$이므로
$$
\begin{aligned}
d &= 2^l - 2^k \\
&\ge 2^{k+1} - 2^k = 2^k = s + d
\end{aligned}
$$
이고 $s \le 0$이 되어 어긋난다.

**4.** 아니다. $\{a^nb^nc^n : n \ge 0\}$에는 길이가 $3i$인 단어가 모든 $i \ge 0$에서 있지만($s = 0$, $d = 3$), [[languages-that-are-not-context-free|문맥자유가 아닌 언어]]의 (1)에 의해 문맥자유언어가 아니다.
:::

:::exercise[끝부분을 떼어 낸 언어]
$\Sigma$가 알파벳이고 $L$이 $\Sigma$ 위의 문맥자유언어, $R$가 $\Sigma$ 위의 정규언어라 하자.
$$
\begin{aligned}
L/R = \{&u \in \Sigma^* : \\
&uv \in L \text{인 } v \in R \text{가 있다}\}
\end{aligned}
$$
로 쓴다.

1. 글자 $a \in \Sigma$마다 새 글자 $a'$을 하나씩 두고 $\Sigma' = \{a' : a \in \Sigma\}$이라 하자. $L$의 글자 $a$에 $\{a, a'\}$을 대입하는 것에서 시작하여 $L/R$가 문맥자유언어임을 보여라.
2. $L$의 단어의 앞부분 전체, 끝부분 전체, 부분단어 전체의 언어가 모두 문맥자유언어임을 보여라.
3. $L = \{a^nb^nc^k : n, k \ge 0\}$이고 $R = \{b\}^{\star}\{c\}^{\star}$일 때 $L/R$를 구하라.
:::

:::solution
**1.** 단어 $v$의 글자 $a$를 모두 $a'$으로 바꾼 단어를 $v'$으로 쓰고 $R' = \{v' : v \in R\}$이라 하자. $R'$은 $R$의 준동형의 상이므로 [[reversal-and-homomorphisms-of-regular-languages|정규언어의 뒤집기와 준동형]]의 (4)에 의해 정규언어이고, $\Sigma^*R'$은 [[kleenes-theorem|클리니 정리]]의 (2)에 의해 $\Sigma \cup \Sigma'$ 위의 정규언어이다.

글자 $a$에 $\{a, a'\}$을 대입한 언어 $s(L)$은 [[operations-on-context-free-languages|문맥자유언어의 합집합, 이어 붙이기, 별, 대입]]의 (1), (2)에 의해 문맥자유언어이다. $s(L)$의 원소는 $L$의 단어에서 몇 글자에 $'$을 붙인 단어이다. [[intersection-with-a-regular-language|문맥자유언어와 정규언어의 교집합]]의 (3)에 의해
$$
M = s(L) \cap \Sigma^*R'
$$
도 문맥자유언어이다. $\Sigma^*R'$의 단어는 $u \in \Sigma^*$, $v \in R$로 $uv'$ 꼴이고, 이 단어가 $s(L)$의 원소인 것은 정확히 $'$을 뗀 $uv$가 $L$의 원소일 때이다. 곧
$$
M = \{uv' : u \in \Sigma^*,\ v \in R,\ uv \in L\}
$$
이다. $a \in \Sigma$마다 $h(a) = a$, $h(a') = \varepsilon$인 준동형 $h$에서 $h(M) = L/R$이므로, 문맥자유언어의 합집합, 이어 붙이기, 별, 대입의 (5)에 의해 $L/R$는 문맥자유언어이다.

**2.** 앞부분 전체는 $L/\Sigma^*$이고 $\Sigma^*$은 정규언어이다. $v$가 $w$의 끝부분인 것은 정확히 $\operatorname{rev}(v)$가 $\operatorname{rev}(w)$의 앞부분일 때이므로, 끝부분 전체는 $\operatorname{rev}(\operatorname{rev}(L)/\Sigma^*)$이고 같은 항목의 (4)를 두 번 써서 문맥자유언어이다. 부분단어는 앞부분의 끝부분이므로 두 결과를 차례로 쓴다.

**3.** $a^nb^nc^k$의 앞부분 $u$ 가운데 나머지가 $R$의 원소인 것을 모은다. 나머지에 $a$가 없어야 하므로 $u$는 $a^n$을 품는다. 따라서 $u$는 $a^nb^i$($0 \le i \le n$)이거나 $a^nb^nc^i$($0 \le i \le k$)이다. 거꾸로 이때 나머지는 차례로 $b^{n-i}c^k$와 $c^{k-i}$이므로 $R$의 원소이다. $k$는 마음대로 크게 잡을 수 있으므로
$$
\begin{aligned}
L/R = {}&\{a^nb^i : 0 \le i \le n\} \\
&\cup \{a^nb^nc^i : n, i \ge 0\}
\end{aligned}
$$
이다.
:::

:::exercise[세 글자의 개수가 모두 같지는 않은 단어]
$a, b, c$가 서로 다른 글자이고 $E$를 세 글자가 같은 횟수로 나오는 $\{a, b, c\}$ 위의 단어 전체의 언어라 하자. $D_{=}$는 $a$와 $b$가 같은 횟수로 나오는 $\{a, b\}$ 위의 단어 전체의 언어이다([[balanced-words-and-equal-counts|올바른 괄호열과 두 글자의 개수가 같은 단어]]).

1. $a$가 $b$보다 많이 나오는 $\{a, b\}$ 위의 단어 전체의 언어 $M$이
   $$
   M = D_{=}(\{a\}D_{=})^{+}
   $$
   임을 보여라.
2. $a$가 $b$보다 많이 나오는 $\{a, b, c\}$ 위의 단어 전체의 언어가 문맥자유언어임을 보여라.
3. $\{a, b, c\}^* - E$는 문맥자유언어이지만 그 여집합 $E$는 아님을 보여라.
:::

:::solution
단어 $w$에서 $a$의 개수에서 $b$의 개수를 뺀 수를 $H(w)$로 쓴다. $H(ww') = H(w) + H(w')$이다.

**1.** *$\supseteq$.* $w = x_0ax_1a \cdots ax_k$이고 $k \ge 1$, $x_j \in D_{=}$이면 $H(w) = k \ge 1$이다.

*$\subseteq$.* $H(w) = k \ge 1$이라 하자. 앞부분의 길이를 하나씩 늘리면 $H$의 값은 $0$에서 시작해 한 번에 $1$씩 오르내리며 $k$에 이른다. 그러므로 $1 \le j \le k$마다 $H$의 값이 $j$인 앞부분이 있고, 그 가운데 가장 짧은 것을 $y_j$라 하자. $y_j$보다 짧은 앞부분의 $H$의 값은 모두 $j$보다 작다($j$보다 크려면 먼저 $j$를 지나야 한다). 따라서 $y_j$의 마지막 글자는 $a$이고, $y_1, \dots, y_k$는 차례로 길어진다. $y_0 = \varepsilon$으로 두면 $y_j = y_{j-1}x_{j-1}a$이고
$$
\begin{aligned}
H(x_{j-1}) &= H(y_j) - 1 - H(y_{j-1}) \\
&= j - 1 - (j - 1) = 0
\end{aligned}
$$
이다. $w = y_kx_k$라 하면 $H(x_k) = k - k = 0$이다. 모든 $x_j$가 $D_{=}$의 원소이고 $w = x_0ax_1a \cdots ax_k$이다.

**2.** 올바른 괄호열과 두 글자의 개수가 같은 단어의 (2)에 의해 $D_{=}$는 문맥자유언어이다. 1과 [[operations-on-context-free-languages|문맥자유언어의 합집합, 이어 붙이기, 별, 대입]]의 (1), (3)에 의해 $M$도 문맥자유언어이다. $M$의 글자 $a$에 $\{c\}^{\star}\{a\}\{c\}^{\star}$를, $b$에 $\{c\}^{\star}\{b\}\{c\}^{\star}$를 대입하자. 대입한 두 언어도 같은 항목의 (1), (3)에 의해 문맥자유언어이므로, (2)에 의해 결과는 문맥자유언어이다. 결과의 단어는 $M$의 단어의 앞뒤와 글자 사이에 $c$를 몇 개씩 끼운 것이다. $\varepsilon \notin M$이므로 $M$의 단어에는 글자가 하나 이상 있고, 맨 앞과 맨 뒤를 포함한 모든 자리에 $c$를 끼울 수 있다. 따라서 이것이 구하는 언어이다.

**3.** 2의 언어를 $M_{ab}$로 쓰고, 글자의 역할을 바꾼 언어를 $M_{ba}$, $M_{bc}$, $M_{cb}$, $M_{ac}$, $M_{ca}$로 쓴다. 세 글자의 개수가 모두 같지는 않은 것은 정확히 어떤 두 글자의 개수가 다를 때이므로 $\{a, b, c\}^* - E$는 이 여섯 언어의 합집합이고, 문맥자유언어이다. 한편
$$
\begin{aligned}
&E \cap \{a\}^{\star}\{b\}^{\star}\{c\}^{\star} \\
&\quad = \{a^nb^nc^n : n \ge 0\}
\end{aligned}
$$
이므로, $E$가 문맥자유언어라면 [[intersection-with-a-regular-language|문맥자유언어와 정규언어의 교집합]]의 (3)에 의해 이것도 문맥자유언어가 되어 [[languages-that-are-not-context-free|문맥자유가 아닌 언어]]의 (1)에 어긋난다.
:::
