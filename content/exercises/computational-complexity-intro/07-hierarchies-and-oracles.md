---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

이 단원의 "수"는 $0$ 이상인 정수이다. 신탁은 따로 말하지 않으면 $\{0, 1\}$ 위의 언어이다.

:::exercise[신탁에 드는 앞부분의 개수]
$B \subseteq \{0, 1\}^*$라 하자. $x \in \{0, 1\}^*$의 앞부분은 $\varepsilon$과 $x$ 자신을 포함하여 $|x| + 1$개이다. 이 가운데 $B$에 속하는 것이 홀수 개인 $x$ 전체의 언어를 $L_B$라 하자. ${\mathtt{+}}$, ${\mathtt{-}}$, $\#$은 정수 $5$, $6$, $2$이고 $D = \{0, 1, {\mathtt{+}}, {\mathtt{-}}, \#\}$이다. $y, w \in \{0, 1\}^*$, $\alpha \in \{{\mathtt{+}}, {\mathtt{-}}\}$일 때 단어 $y \alpha w$는 "앞부분 $y$까지 왔고 아직 $y$는 묻지 않았으며, 남은 글자는 $w$이다. 지금까지 '예'가 홀수 번이면 $\alpha = {\mathtt{+}}$, 짝수 번이면 $\alpha = {\mathtt{-}}$이다"를 뜻하게 한다.

1. 이 뜻에 맞는 신탁 되풀이 $(a, s_0, s_1, u, G, \pi)$를 적고, 조건 (가), (나), (다)를 확인하여 $L_B \in \mathsf{P}^B$를 보여라.
2. $x = 1011$이고 $B$의 단어 가운데 $x$의 앞부분인 것이 $\varepsilon$, $10$, $101$일 때 $z_0, z_1, \dots$를 값이 더 바뀌지 않을 때까지 적어라.
:::

:::solution
**1.** $a(x) = {\mathtt{-}}x$로 둔다. $\bar{{\mathtt{+}}} = {\mathtt{-}}$, $\bar{{\mathtt{-}}} = {\mathtt{+}}$로 쓰고 나머지를 다음 표로 정한다. $b \in \{0, 1\}$이다.

| $z$ | $u(z)$ | $s_1(z)$ | $s_0(z)$ |
|---|---|---|---|
| $y \alpha b w$ | $y$ | $y b \bar{\alpha} w$ | $y b \alpha w$ |
| $y \alpha$ | $y$ | $\# \bar{\alpha}$ | $\# \alpha$ |
| 나머지 | $\varepsilon$ | $z$ | $z$ |

$G = \{\#{\mathtt{+}}\}$이고 $\pi(n) = 2n + 2$이다. $z$가 첫째 줄이나 둘째 줄의 꼴인지는 ${\mathtt{+}}$와 ${\mathtt{-}}$가 합해서 한 번 나오고 $\#$이 나오지 않는지로 정해진다. $y$와 뒤의 단어는 그 글자의 앞과 뒤이고, $b$와 $w$는 뒤의 단어의 첫 글자와 그것을 지운 단어이다. 그러므로 $a$, $s_0$, $s_1$, $u$는 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1), (3), (7)과 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (1)에 의해 $\mathsf{FP}$의 원소이다. $G$는 유한하므로 $\mathsf{P}$에 속한다(다항 시간 함수의 합성과 경우 나누기의 (5)).

$n = |x|$라 하자. $j \le n$이면 $z_j = y \alpha w$이고, $y$는 $x$의 처음 $j$글자, $w$는 나머지이며, $\alpha$는 길이가 $j$보다 작은 앞부분 가운데 $B$에 속하는 것의 개수의 홀짝을 나타낸다. $j = 0$이면 개수가 $0$이고 $\alpha = {\mathtt{-}}$이다. $j$에서 성립하고 $j < n$이면, $y \in B$일 때만 $\alpha$가 뒤집히므로 $j + 1$에서도 성립한다. $z_n = x \alpha$에서 마지막으로 $x$를 묻고 $z_{n+1} = \# \alpha'$이 되며, $\alpha' = {\mathtt{+}}$인 것은 정확히 $x \in L_B$일 때이다. 그 뒤로는 바뀌지 않는다.

$N = 2n + 2$이다. $j \le n$이면 $|z_j| = n + 1 \le N$이고 $j > n$이면 $|z_j| = 2 \le N$이므로 (가)가 성립한다. $n + 1 \le N$이므로 $z_N = z_{N+1} = z_{n+1}$이고 (나)와 (다)도 성립한다. $n = 0$이면 $z_0 = {\mathtt{-}}$, $z_1 = \#\alpha'$이고 $N = 2$이다. [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (5)에 의해 $L_B \in \mathsf{P}^B$이다.

**2.** 차례로 $\varepsilon$, $1$, $10$, $101$, $1011$을 묻고 "예", "아니오", "예", "예", "아니오"를 듣는다.
$$
\begin{aligned}
&{\mathtt{-}}1011,\quad 1{\mathtt{+}}011,\quad 10{\mathtt{+}}11, \\
&101{\mathtt{-}}1,\quad 1011{\mathtt{+}},\quad \#{\mathtt{+}}
\end{aligned}
$$
$B$에 속하는 앞부분이 $3$개로 홀수이므로 $x \in L_B$이고, $z_5 = \#{\mathtt{+}} \in G$와 맞다.
:::

:::exercise[공간이 넉넉하다는 조건의 계산]
[[space-hierarchy-theorem|공간 위계 정리]]의 (1)은 모든 수 $E$, $l_0$에 대하여
$$
E(l + T(l) + 1) \le S(l)
$$
이고 $l \ge l_0$인 $l$이 있을 것을 요구한다. $T(l) = l^2$이라 하자.

1. $S(l) = l^3$, $E = 10$일 때 이 부등식이 성립하는 가장 작은 $l$을 구하고, 그 이상인 모든 $l$에서 성립함을 보여라.
2. $S(l) = l^2$이면 이 조건이 성립하지 않음을 보여라.
3. $S(l) = l^2 \ell(l)$이면 조건이 성립함을 보이고, 이 $S$의 공간 대각 언어가 $\mathsf{PSPACE}$에 속하지만 $\operatorname{DSPACE}(n^2)$에는 속하지 않음을 끌어내라.
:::

:::solution
**1.** $l \le 10$이면 $l^3 \le 10 l^2 < 10(l^2 + l + 1)$이므로 성립하지 않는다. $l = 11$이면 왼쪽은 $10 \cdot (11 + 121 + 1) = 1330$이고 오른쪽은 $1331$이므로 성립한다. $l \ge 11$이면
$$
\begin{aligned}
&l^3 - 10l^2 - 10l - 10 \\
&\quad = l^2(l - 10) - 10l - 10 \\
&\quad \ge l^2 - 10l - 10 \\
&\quad = l(l - 10) - 10 \ge 1
\end{aligned}
$$
이므로 성립한다. 가장 작은 $l$은 $11$이다.

**2.** $E = 1$이면 모든 $l$에서 $l + l^2 + 1 > l^2$이다. 그러므로 $E = 1$에서 부등식을 만족하는 $l$이 하나도 없다.

**3.** $E$와 $l_0$이 수라 하고 $l = 2^{3E + l_0}$으로 둔다. $l \ge 1$이므로 $l + l^2 + 1 \le 3l^2$이다. $\ell(l)$은 $l < 2^r$인 가장 작은 $r$이므로 $\ell(l) = 3E + l_0 + 1 \ge 3E$이다. 따라서
$$
\begin{aligned}
E(l + l^2 + 1) &\le 3E\, l^2 \\
&\le l^2 \ell(l) = S(l)
\end{aligned}
$$
이고 $l \ge 3E + l_0 \ge l_0$이다. 공간 위계 정리의 (1)에 의해 $D^{\mathrm{sp}}_S \notin \operatorname{DSPACE}(n^2)$이다.

$w \in \{0, 1\}^*$에서 값이 $1^{S(|w|)}$인 함수를 보자. $1^{|w|^2}$은 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (ii)로 얻는다. $\ell(|w|) = |\operatorname{bin}(|w|)|$이므로([[space-complexity-classes|공간 복잡도 모임]]의 (1)의 (i)) $1^{\ell(|w|)}$은 $1^{|w|}$에서 $\operatorname{bin}(|w|)$를 만들고([[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (3)) 글자를 모두 $1$로 바꾸면 된다. 다시 (2)의 (ii)로 두 길이를 곱한다. 그러므로 이 함수는 $\mathsf{FP}$의 원소이고, [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 (3)의 (iv)에 의해 다항 공간 걸음으로 얻어진다. 공간 위계 정리의 (2)에 의해 $D^{\mathrm{sp}}_S \in \mathsf{PSPACE}$이다.

$S(l)$이 $l^2$보다 $\ell(l)$배만 커도 (1)을 쓸 수 있다는 뜻이다. 다만 이 풀이는 $D^{\mathrm{sp}}_S$를 결정하는 데 칸이 얼마나 드는지를 다항식이라고만 말한다.
:::

:::exercise[신탁의 단어 몇 개를 바꾸면]
$B$와 $B'$이 입력 알파벳 위의 언어이고, 둘 가운데 하나에만 속하는 단어가 유한 개라 하자.

1. $\mathsf{P}^B = \mathsf{P}^{B'}$이고 $\mathsf{NP}^B = \mathsf{NP}^{B'}$임을 보여라.
2. $B$가 유한집합이면 $\mathsf{P}^B$와 $\mathsf{NP}^B$는 무엇인가?
3. 바꾸는 단어가 유한 개라는 조건을 빼면 1이 성립하지 않는 예가 있음을 보여라.
:::

:::solution
**1.** $R \in \mathsf{P}^B$라 하자. [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (5)에 의해 $R$의 $B$에 대한 신탁 되풀이 $(a, s_0, s_1, u, G, \pi)$가 있다. $V = B - B'$, $V' = B' - B$로 두면 둘 다 유한집합이다. 새 함수를 다음으로 정한다.

- $u(z) \in V$이면 $s'_0(z) = s'_1(z) = s_1(z)$이다.
- $u(z) \in V'$이면 $s'_0(z) = s'_1(z) = s_0(z)$이다.
- 둘 다 아니면 $s'_0(z) = s_0(z)$, $s'_1(z) = s_1(z)$이다.

"$u(z) \in V$"와 "$u(z) \in V'$"은 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (5)와 (4)에 의해 $\mathsf{P}$에 속하므로, (3)에 의해 $s'_0, s'_1 \in \mathsf{FP}$이다. $u(z) \in V$이면 $u(z) \in B$이고 $\sigma^B(z) = s_1(z)$이다. $u(z) \in V'$이면 $u(z) \notin B$이고 $\sigma^B(z) = s_0(z)$이다. 둘 다 아니면 $u(z) \in B$인 것과 $u(z) \in B'$인 것이 같다. 어느 경우에나 $s'_0$, $s'_1$, $u$로 $B'$에 물어 얻는 다음 단어가 $\sigma^B(z)$이다. 따라서 $z_0, z_1, \dots$가 그대로이고, $(a, s'_0, s'_1, u, G, \pi)$는 $R$의 $B'$에 대한 신탁 되풀이이다. 신탁이 있는 튜링 기계의 (5)에 의해 $R \in \mathsf{P}^{B'}$이다. $B$와 $B'$을 바꾸어도 같은 논증이 되므로 $\mathsf{P}^B = \mathsf{P}^{B'}$이다.

$\mathsf{NP}^B$의 정의에서 신탁은 관계 $R$이 $\mathsf{P}^B$에 속한다는 조건에만 나온다. 앞에서 보인 것은 자리가 여러 개인 관계에도 성립하므로 $\mathsf{NP}^B = \mathsf{NP}^{B'}$이다.

**2.** $B' = \emptyset$으로 두고 1을 쓴다. 신탁이 있는 튜링 기계의 (6)의 (iv)에 의해 $\mathsf{P}^B = \mathsf{P}^\emptyset = \mathsf{P}$이고 $\mathsf{NP}^B = \mathsf{NP}$이다.

**3.** $B' = \emptyset$이고 $B$가 $\mathsf{P}$에 속하지 않는 언어라 하자. [[space-hierarchy-theorem|공간 위계 정리]]의 (5)에서 $\mathsf{P} \subseteq \mathsf{EXP}$, $\mathsf{P} \ne \mathsf{EXP}$이므로 그런 $B$가 있다. 신탁이 있는 튜링 기계의 (6)의 (v)에 의해 $B \in \mathsf{P}^B$이지만 $B \notin \mathsf{P} = \mathsf{P}^{B'}$이다.
:::

:::exercise[신탁 둘을 하나로 묶기]
$B, C \subseteq \{0, 1\}^*$에 대하여
$$
\begin{aligned}
B \oplus C = {}&\{0w : w \in B\} \\
&\cup \{1w : w \in C\}
\end{aligned}
$$
로 둔다. $E \subseteq \{0, 1\}^*$이고 $A$는 입력 알파벳이다.

1. $\mathsf{P}^B$에 속하는 언어와 $\mathsf{P}^C$에 속하는 언어는 모두 $\mathsf{P}^{B \oplus C}$에 속함을 보여라.
2. $L_1, L_2 \subseteq A^*$이고 $L_1, L_2 \in \mathsf{P}^E$이면 $L_1 \cap L_2 \in \mathsf{P}^E$이고 $L_1 \cup L_2 \in \mathsf{P}^E$임을 보여라.
3. $B \in \mathsf{P}^E$이고 $C \in \mathsf{P}^E$이면 $B \oplus C \in \mathsf{P}^E$임을 보여라.
:::

:::solution
**1.** $L \in \mathsf{P}^B$이고 $(a, s_0, s_1, u, G, \pi)$가 $L$의 $B$에 대한 신탁 되풀이라 하자([[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (5)). $u'(z) = 0u(z)$로 두면 $u' \in \mathsf{FP}$이다. $0$으로 시작하는 단어 $0v$가 $B \oplus C$에 속하는 것은 정확히 $v \in B$일 때이므로, $u'$으로 $B \oplus C$에 물은 답은 $u$로 $B$에 물은 답과 늘 같다. 따라서 $(a, s_0, s_1, u', G, \pi)$는 $L$의 $B \oplus C$에 대한 신탁 되풀이이고 $L \in \mathsf{P}^{B \oplus C}$이다. $\mathsf{P}^C$에서는 $u'(z) = 1u(z)$로 둔다.

**2.** $i = 1, 2$에서 $L_i$의 $E$에 대한 신탁 되풀이를 $(a_i, s_{i,0}, s_{i,1}, u_i, G_i, \pi_i)$라 하고, 그 단어의 알파벳을 $D_i$라 하자. $c$를 $1$도 아니고 $D_1$, $D_2$의 원소도 아닌 양의 정수로 잡고, 단어 셋을 묶은
$$
\langle 1^h, z, z' \rangle_c = 1^h\, c\, z\, c\, z'
$$
을 쓴다. 앞의 $1^h$는 첫째 되풀이를 몇 번 더 할지를 센다. 새 되풀이를 이렇게 정한다.

- $a(x) = \langle 1^{\pi_1(|x|)}, a_1(x), a_2(x) \rangle_c$이다.
- $h \ge 1$이면 $u_1(z)$를 묻고, 답이 $e$이면 $\langle 1^{h-1}, s_{1,e}(z), z' \rangle_c$로 간다. $e = 1$은 "예", $e = 0$은 "아니오"이다.
- $h = 0$이면 $u_2(z')$을 묻고, 답이 $e$이면 $\langle \varepsilon, z, s_{2,e}(z') \rangle_c$로 간다.
- 이런 꼴이 아닌 단어에서는 $\varepsilon$을 묻고 그대로 둔다.
- $G$는 $z \in G_1$이고 $z' \in G_2$인 $\langle \varepsilon, z, z' \rangle_c$ 전체이다.

쓰인 함수와 관계는 [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (1), (3), (4), (8)과 [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (iv)에 의해 $\mathsf{FP}$와 $\mathsf{P}$에 속한다.

$n = |x|$, $N_i = \pi_i(n)$이라 하자. $L_i$의 되풀이에서 나오는 단어를 $z_{i,0}, z_{i,1}, \dots$로 쓴다. 새 되풀이의 $j$번째 단어는 $j \le N_1$이면 $\langle 1^{N_1 - j}, z_{1,j}, z_{2,0} \rangle_c$이고, $j \ge N_1$이면 $\langle \varepsilon, z_{1,N_1}, z_{2,j-N_1} \rangle_c$이다. 조건 (나)에 의해 $z_{2,j}$는 $j \ge N_2$에서 바뀌지 않는다. 그러므로 새 되풀이의 단어는 $N_1 + N_2$번째부터 바뀌지 않고, 길이는 모두 $2N_1 + N_2 + 2$ 이하이다. $\pi_i(n) = C_i n^{d_i} + C_i$일 때, $K = 2C_1 + C_2 + 2$로 두고 $d$를 $d_1$과 $d_2$ 가운데 큰 것으로 하여 $\pi(n) = Kn^d + K$로 두면 $\pi(n) \ge 2N_1 + N_2 + 2$이다. $n = 0$이어도 $d_1, d_2, d \ge 1$이어서 $\pi_i(0) = C_i$, $\pi(0) = K$이므로 맞다. 따라서 (가)와 (나)가 성립한다. 마지막 단어가 $G$에 속하는 것은 정확히 $z_{1,N_1} \in G_1$이고 $z_{2,N_2} \in G_2$일 때, 곧 $x \in L_1 \cap L_2$일 때이다. 신탁이 있는 튜링 기계의 (5)에 의해 $L_1 \cap L_2 \in \mathsf{P}^E$이다.

$L_1 \cup L_2 = A^* - ((A^* - L_1) \cap (A^* - L_2))$이므로 신탁이 있는 튜링 기계의 (6)의 (ii)에 의해 합집합도 $\mathsf{P}^E$에 속한다.

**3.** $x \in \{0, 1\}^*$에서 첫 글자를 지운 단어를 $t(x)$라 하면 $t \in \mathsf{FP}$이다($t(\varepsilon) = \varepsilon$, 단어를 다루는 다항 시간 함수의 (1)의 (ii)). $S_0$과 $S_1$을 각각 $0$과 $1$로 시작하는 단어 전체의 언어라 하면 둘 다 $\mathsf{P}$에 속하고, 따라서 $\mathsf{P}^E$에 속한다(신탁이 있는 튜링 기계의 (6)의 (iii)). 같은 항목의 (6)의 (ii)에 의해 $\{x : t(x) \in B\}$와 $\{x : t(x) \in C\}$도 $\mathsf{P}^E$에 속한다.
$$
\begin{aligned}
B \oplus C = {}&(S_0 \cap \{x : t(x) \in B\}) \\
&\cup (S_1 \cap \{x : t(x) \in C\})
\end{aligned}
$$
이므로 2에 의해 $B \oplus C \in \mathsf{P}^E$이다. 1과 함께 보면 $B \oplus C$는 $B$와 $C$에 모두 답할 수 있는 신탁이고, 그런 신탁 $E$는 무엇이든 $B \oplus C$에도 다항 시간에 답한다.
:::

:::exercise[어느 신탁에서도 틀리지 않는 기계]
$M$은 판정하는 신탁 튜링 기계이고 $1$이 $M$의 자료 글자라 하자. **모든** $B \subseteq \{0, 1\}^*$와 모든 수 $n$에 대하여 $M^B$는 $I_M(1^n)$에서 멈추고, $1^n \in U_B$이면 수용하고 아니면 거부한다고 하자. $U_B$는 [[oracle-separating-p-from-np|P 와 NP 를 가르는 신탁]]의 것이다.

1. $M^\emptyset$은 $I_M(1^n)$에서 멈출 때까지 길이가 $n$인 $\{0, 1\}$ 위의 단어를 모두 물음을 보여라.
2. $M^\emptyset$이 $I_M(1^n)$에서 멈춘 시각은 $n + 2^n$ 이상임을 보여라.
3. $M$이 $n = 20$에서 늘 $(n + 2)^4$걸음 안에 멈출 수 있는가?
4. 1과 2만으로는 "$U_B \notin \mathsf{P}^B$인 $B$가 있다"를 얻을 수 없다. 무엇이 모자라는가?
:::

:::solution
**1.** $M^\emptyset$이 $I_M(1^n)$에서 시각 $t$에 멈춘다고 하자. $1^n \notin U_\emptyset$이므로 멈춘 상태는 거부 상태이다. 길이가 $n$인 단어 $w \in \{0, 1\}^*$를 $t$보다 앞선 시각에 묻지 않았다고 하자. $B' = \{w\}$로 두면, $M^\emptyset$이 물은 단어 $v$는 모두 $v \ne w$이므로 "$v \in \emptyset$인 것은 정확히 $v \in B'$일 때이다"가 성립한다. [[oracle-turing-machine|신탁이 있는 튜링 기계]]의 (3)에 의해 $M^{B'}$도 시각 $t$에 같은 배치에 이르러 거부한다. 그런데 $1^n \in U_{B'}$이므로 $M^{B'}$은 수용해야 한다. 이것은 모순이다.

**2.** 한 시각에 묻는 단어는 많아야 하나이므로, 1에 의해 길이가 $n$인 단어를 묻는 시각이 $2^n$개 이상 있다. 신탁이 있는 튜링 기계의 (2)에 의해 길이가 $n$인 단어를 묻는 시각은 $n$ 이상이다. 이 시각은 모두 $n$ 이상 $t$ 미만이고 그런 시각은 $t - n$개이므로 $t - n \ge 2^n$이다. $n = 0$이면 $t \ge 1$이라는 말이고, $\varepsilon$을 한 번은 물어야 하므로 맞다.

**3.** 없다. $(20 + 2)^4 = 234256$이고
$$
20 + 2^{20} = 1048596
$$
이다. 신탁이 $\emptyset$이고 입력이 $1^{20}$일 때 $M$은 $1048596$걸음 이상 가야 한다.

**4.** 1과 2는 모든 신탁에서 옳은 기계가 빠를 수 없다는 것, 곧 빠른 기계마다 그 기계가 틀리는 신탁이 있다는 것을 말한다. 이 신탁은 기계마다 달라도 된다. "$U_B \notin \mathsf{P}^B$"에는 모든 빠른 기계가 틀리는 $B$ 하나가 필요하다. 예를 들어 $B = \emptyset$ 하나만 놓고 보면 $U_\emptyset = \emptyset$이고, 묻지도 않고 거부하는 기계가 이것을 결정한다. P 와 NP 를 가르는 신탁의 단계 구성은 기계를 한 줄로 늘어놓고 하나씩 틀리게 만들면서 앞에서 한 일을 지켜, 신탁 하나로 모은다.
:::

:::exercise[채워 넣은 글자와 공간의 거듭제곱]
$c \ge 1$이라 하자. $\mathsf{P} = \operatorname{DSPACE}(n^c)$라고 가정하고 모순을 끌어내려 한다. [[space-hierarchy-theorem|공간 위계 정리]]의 (3)에 의해, $e > c$인 수 $e$와 $L \in \operatorname{DSPACE}(n^e)$이고 $L \notin \operatorname{DSPACE}(n^c)$인 언어 $L$이 있다. $L \subseteq A^*$인 입력 알파벳 $A$를 정하고, $1$도 아니고 $A$의 원소도 아닌 양의 정수 $\kappa$를 잡아
$$
\begin{aligned}
F &= \{x\, \kappa\, 1^{|x|^e + 1} : x \in A^*\}, \\
L' &= \{x\, \kappa\, 1^{|x|^e + 1} : x \in L\}
\end{aligned}
$$
로 둔다.

1. $e = 3$이고 $|x| = 2$이면 $x \kappa 1^{|x|^e + 1}$의 길이는 얼마인가? 일반적으로 이 단어를 $y$라 할 때 $|x|^e \le |y|$임을 확인하여라.
2. $F \in \mathsf{P}$임을 보이고, 가정을 써서 $L' \in \operatorname{DSPACE}(n^c)$임을 보여라.
3. 모순을 끌어내어 모든 $c \ge 1$에서 $\mathsf{P} \ne \operatorname{DSPACE}(n^c)$임을 결론지어라. 이 논증은 두 모임 가운데 어느 쪽이 다른 쪽에 들지 않는지 말해 주는가?
:::

:::solution
**1.** $2 + 1 + (8 + 1) = 12$이다. 일반적으로 $|y| = |x| + |x|^e + 2$이므로 $|x|^e \le |y|$이고 $|x| \le |y|$이다.

**2.** 입력 알파벳 $A' = A \cup \{1, \kappa\}$를 쓴다. $y \in A'^*$에서 처음 나오는 $\kappa$의 앞을 $x$, 뒤를 $v$라 하자. $y \in F$인 것은 정확히 $\kappa$가 $y$에 나오고 $x \in A^*$이며 $v = 1^{|x|^e + 1}$일 때이다. $x$에서 $1^{|x|^e + 1}$을 값으로 하는 함수는 $\mathsf{FP}$의 원소이므로([[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 (2)의 (iv)에서 $C = 1$, $d = e$), [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 (4)와 (7)에 의해 $F \in \mathsf{P}$이다. 가정에 의해 $F \in \operatorname{DSPACE}(n^c)$이다.

이제 [[iteration-in-bounded-space|정해진 공간 안의 되풀이와 재귀]]의 규칙으로 $L'$을 판정한다. $B = A' \cup \{0, 1\}$로 둔다. $y \in F$ 위에서 $x$는 공간 $|y|$로 얻어진다. 먼저 $y$를 얻고(그 항목의 (2)), 마지막 글자가 $\kappa$가 될 때까지 마지막 글자를 지운다. 이 되풀이에서 단어의 길이는 $|y|$를 넘지 않으므로 (5)의 (i)에 의해 공간 $|y|$로 된다. 그런 다음 $\kappa$를 지우면 $x$이다. $L \in \operatorname{DSPACE}(n^e)$이므로 (3)의 (iii)에 의해 $x \in L$은 공간 $|x|^e + |x|$로 판정된다. (1)의 (iii)과 (v)로 이으면 $F$ 위에서 "$x \in L$"은 공간 $|y| + |x|^e + |x| \le 3|y|$로, 따라서 공간 $|y|$로 판정된다.

$c \ge 1$이므로 모든 수 $n$에서 $n \le n^c$이고, $F$ 위에서 "$x \in L$"은 공간 $|y|^c$로도 판정된다. $y \in F$인지는 (3)의 (ii)에 의해 공간 $|y|^c$로 판정된다. $y \notin F$이면 답을 $0$으로 하고 $y \in F$이면 "$x \in L$"의 답을 내면((1)의 (iv)) $L'$이 $A'^*$ 위에서 공간 $|y|^c$로 판정된다. (3)의 (ii)에 의해 $L' \in \operatorname{DSPACE}(n^c)$이다.

**3.** 가정에 의해 $L' \in \mathsf{P}$이다. $x$에서 값이 $x \kappa 1^{|x|^e + 1}$인 함수 $f : A^* \to A'^*$는 $\mathsf{FP}$의 원소이다. $x$는 $f(x)$에서 하나로 정해지므로 $x \in L$인 것은 정확히 $f(x) \in L'$일 때이다. 곧 $L \le_{\mathrm{p}} L'$이고, [[polynomial-time-reduction|다항 시간 환원]]의 (4)에 의해 $L \in \mathsf{P}$이다. 다시 가정에 의해 $L \in \operatorname{DSPACE}(n^c)$인데, 이것은 $L$을 고른 조건에 어긋난다. 그러므로 $\mathsf{P} \ne \operatorname{DSPACE}(n^c)$이다.

어느 쪽인지는 말해 주지 않는다. $\mathsf{P} \subseteq \operatorname{DSPACE}(n^c)$와 $\operatorname{DSPACE}(n^c) \subseteq \mathsf{P}$ 가운데 적어도 하나가 성립하지 않는다는 것만 나온다. 가정은 두 방향으로 모두 쓰였다. $F \in \mathsf{P}$에서 $F \in \operatorname{DSPACE}(n^c)$로 갈 때와 $L$의 끝에서는 앞의 포함을, $L' \in \mathsf{P}$를 얻을 때는 뒤의 포함을 썼다. 모순을 낳는 것은 $\mathsf{P}$가 다항 시간 환원에 대하여 아래로 닫혀 있다는 사실이다. 글자를 채워 넣는 환원은 단어를 다항식만큼 늘여, 큰 공간이 드는 문제를 작은 공간의 문제로 보이게 한다.
:::
