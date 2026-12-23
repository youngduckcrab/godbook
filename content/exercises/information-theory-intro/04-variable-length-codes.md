---
written_by: Claude
status: reviewed
added: 2026-12-23
---

이 파일에서 $B = \{0, 1\}$이거나 $B = \{0, 1, 2\}$일 때 기호열 $\langle 1, 1, 0 \rangle$을 $110$처럼 줄여 쓴다. $\varepsilon$은 빈 기호열이고, 글자의 집합과 부호 알파벳은 공집합이 아닌 유한집합이다.

:::exercise[부호어가 주어진 네 글자 부호의 판정]
다음은 $B = \{0, 1\}$ 위의 글자 부호의 부호어를 글자의 차례로 적은 것이다. 각각의 크래프트 합을 구하고, 접두 부호인지와 일의 복호 가능한지를 판정하라.

1. $01$, $10$, $001$
2. $01$, $10$, $101$
3. $0$, $01$, $10$, $11$
4. $1$, $10$, $100$
:::

:::solution
글자를 차례로 $a_1, a_2, \dots$로, 글자 부호를 $c$로 쓴다.

**1.** $\operatorname{Kr}(c) = \frac{1}{4} + \frac{1}{4} + \frac{1}{8} = \frac{5}{8}$이다. $01$과 $10$은 서로의 앞부분이 아니고, $001$은 $00$으로 시작하므로 $01$과 $10$은 $001$의 앞부분이 아니다. [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 (2)의 (iv)에 의해 접두 부호이고, (3)의 (ii)에 의해 일의 복호 가능하다.

**2.** $\operatorname{Kr}(c) = \frac{5}{8}$이다. $10$이 $101$의 앞부분이므로 접두 부호가 아니다. 또
$$
c^*(\langle a_2, a_3 \rangle) = 10101 = c^*(\langle a_3, a_1 \rangle)
$$
이므로 일의 복호 가능하지 않다. 1과 크래프트 합이 같지만 판정은 다르다.

**3.** $\operatorname{Kr}(c) = \frac{1}{2} + 3 \cdot \frac{1}{4} = \frac{5}{4} > 1$이므로 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (3)의 (ii)에 의해 일의 복호 가능하지 않다. $0$이 $01$의 앞부분이므로 접두 부호도 아니다.

**4.** $\operatorname{Kr}(c) = \frac{1}{2} + \frac{1}{4} + \frac{1}{8} = \frac{7}{8}$이다. $1$이 $10$의 앞부분이므로 접두 부호가 아니다.

일의 복호 가능하다는 것을 보인다. 부호어마다 $1$이 맨 앞에 한 번만 나오므로, $c^*(s)$에 $1$이 나오는 횟수는 $\operatorname{len}(s)$이다. $c^*(s) = c^*(t)$이면 $s = t$임을 $\operatorname{len}(s)$에 대한 귀납법으로 보인다. 두 기호열에 $1$이 나오는 횟수가 같으므로 $\operatorname{len}(s) = \operatorname{len}(t)$이고, 이 수가 $0$이면 둘 다 $\varepsilon$이다. $1$ 이상이면 $s = s' \frown \langle a \rangle$, $t = t' \frown \langle b \rangle$로 쓴다. $c(a)$와 $c(b)$는 모두 같은 기호열 $c^*(s) = c^*(t)$에서 마지막으로 나오는 $1$부터 끝까지이므로 같고, $c$가 단사이므로 $a = b$이다. [[string-of-symbols|기호열]]의 (3)의 (iv)에 의해 $c^*(s') = c^*(t')$이고, 귀납 가정에 의해 $s' = t'$이다.
:::

:::exercise[길이만 주어졌을 때 부호어 만들기]
1. 부호어의 길이가 차례로 $2, 2, 3, 3, 3, 4, 4$인 $\{0, 1\}$ 위의 접두 부호가 있음을 보이고, 하나를 [[kraft-converse|크래프트 부등식의 역]]의 (2)의 (ii)의 방법으로 적어라.
2. 부호어의 길이가 차례로 $1, 2, 2, 2, 2, 2, 3, 3, 3$인 일의 복호 가능한 글자 부호가 $B = \{0, 1\}$일 때와 $B = \{0, 1, 2\}$일 때 각각 있는지 판정하고, 있으면 접두 부호로 하나 적어라.
:::

:::solution
**1.** 크래프트 합은 $2 \cdot \frac{1}{4} + 3 \cdot \frac{1}{8} + 2 \cdot \frac{1}{16} = 1$이므로 크래프트 부등식의 역의 (2)에 의해 그런 접두 부호가 있다. 그 (2)의 (ii)의 $s_i$는 차례로 $0, 1, 4, 5, 6, 14, 15$이다. 예를 들어 셋째는 $2 + 2 = 4$이고, 여섯째는 $4 + 4 + 2 + 2 + 2 = 14$이다. 이 수들을 자릿값으로 갖는 길이 $2, 2, 3, 3, 3, 4, 4$인 기호열을 적으면
$$
\begin{gathered}
00,\ 01,\ 100,\ 101, \\
110,\ 1110,\ 1111
\end{gathered}
$$
이다.

**2.** $|B| = 2$이면 크래프트 합이 $\frac{1}{2} + \frac{5}{4} + \frac{3}{8} = \frac{17}{8} > 1$이므로 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (3)의 (ii)에 의해 없다.

$|B| = 3$이면 크래프트 합이 $\frac{1}{3} + \frac{5}{9} + \frac{3}{27} = 1$이므로 크래프트 부등식의 역의 (3)의 (i)에 의해 접두 부호가 있다. 실제로
$$
\begin{gathered}
0,\ 10,\ 11,\ 12,\ 20,\ 21, \\
220,\ 221,\ 222
\end{gathered}
$$
는 어느 것도 다른 것의 앞부분이 아니다. $0$으로 시작하는 것은 $0$ 하나이고, 길이 $3$인 것들은 $22$로 시작하는데 $22$는 부호어가 아니기 때문이다. 글자가 둘 이상이므로 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 (3)의 (ii)에 의해 일의 복호 가능하다.
:::

:::exercise[확률이 12, 6, 5, 4, 2, 1의 비인 여섯 글자의 허프만 부호]
글자 $x_1, \dots, x_6$의 확률이 차례로 $\frac{12}{30}, \frac{6}{30}, \frac{5}{30}, \frac{4}{30}, \frac{2}{30}, \frac{1}{30}$이고 부호 알파벳이 $\{0, 1\}$이라 하자.

1. 허프만 부호를 하나 만들고 $\operatorname{minLen}_2(p)$를 구하라.
2. 이 분포의 모든 허프만 부호에서 글자마다 부호어의 길이가 1의 것과 같음을 보여라.
3. 섀넌 부호의 부호어의 길이와 평균 부호어 길이를 구하고 1의 값과 견주어라.
:::

:::solution
**1.** 확률에 $30$을 곱한 수로 적는다. 가장 작은 둘을 거듭 합치면 다음과 같다.

- $12, 6, 5, 4, 2, 1$에서 $2$와 $1$을 합쳐 $3$
- $12, 6, 5, 4, 3$에서 $4$와 $3$을 합쳐 $7$
- $12, 7, 6, 5$에서 $6$과 $5$를 합쳐 $11$
- $12, 11, 7$에서 $11$과 $7$을 합쳐 $18$
- $18, 12$를 합쳐 $30$

거꾸로 가르면서 $12$의 쪽에 $0$, $18$의 쪽에 $1$을 붙이고, $18$을 $11$의 쪽 $10$과 $7$의 쪽 $11$로 가르고, 이렇게 계속하면
$$
\begin{gathered}
c(x_1) = 0,\quad c(x_2) = 100, \\
c(x_3) = 101,\quad c(x_4) = 110, \\
c(x_5) = 1110,\quad c(x_6) = 1111
\end{gathered}
$$
을 얻는다. [[huffman-coding|허프만 부호]]의 (3)을 거듭 쓰면 평균 부호어 길이는 합친 확률을 모두 더한 것이고, (4)에 의해 이것이 $\operatorname{minLen}_2(p)$이므로
$$
\begin{aligned}
\operatorname{minLen}_2(p) &= \tfrac{3 + 7 + 11 + 18 + 30}{30} \\
&= \tfrac{69}{30} = \tfrac{23}{10}
\end{aligned}
$$
이다. 길이로 직접 구해도 $12 \cdot 1 + (6 + 5 + 4) \cdot 3 + (2 + 1) \cdot 4 = 69$로 같다.

**2.** 1의 각 단계에서 확률들이 모두 서로 다르다. 따라서 가장 작은 두 글자가 하나로 정해지고, 최소 쌍은 두 성분의 차례만 바꿀 수 있다. 차례를 바꾸면 합친 글자의 이름과, 가를 때 $0$이 붙는 쪽만 달라진다. 어느 두 묶음이 합쳐지는지는 그대로이고, 가를 때마다 그 묶음에 든 글자의 부호어 길이가 $1$씩 늘어나므로, 글자마다 부호어의 길이는 $1, 3, 3, 3, 4, 4$로 같다.

**3.** [[shannon-code|섀넌 부호]]의 (1)의 (i)에 의해 섀넌 길이는 $2^{-k} \le p(x)$인 가장 작은 정수 $k$이다. $\frac{1}{p(x)}$가 차례로 $\frac{5}{2}, 5, 6, \frac{15}{2}, 15, 30$이므로 길이는 차례로 $2, 3, 3, 3, 4, 5$이고, 확률이 모두 양수이므로 섀넌 부호가 있다. 평균 부호어 길이는
$$
\begin{aligned}
&\tfrac{12 \cdot 2 + 6 \cdot 3 + 5 \cdot 3 + 4 \cdot 3 + 2 \cdot 4 + 1 \cdot 5}{30} \\
&\quad = \tfrac{82}{30} = \tfrac{41}{15}
\end{aligned}
$$
이고, 허프만 부호의 $\frac{23}{10}$보다 $\frac{13}{30}$ 크다.
:::

:::exercise[다른 분포에 맞춘 섀넌 부호를 쓸 때의 손해]
$A$와 $B$에서 $d = |B| \ge 2$이고 $p, q \in \operatorname{PM}(A)$이며 $p$가 $q$로 지배된다고 하자. $c : A \to B^*$는 $q$의 섀넌 부호이다.

1. 다음 부등식을 보여라.
   $$
   \begin{gathered}
   \frac{\operatorname{H}(p) + \operatorname{D}(p \,\|\, q)}{\ln d} \le \operatorname{Len}_p(c), \\
   \operatorname{Len}_p(c) < \frac{\operatorname{H}(p) + \operatorname{D}(p \,\|\, q)}{\ln d} + 1
   \end{gathered}
   $$
2. $d = 2$, $|A| = 4$이고 $p$가 균등 분포, $q$의 값이 $\frac{1}{2}, \frac{1}{4}, \frac{1}{8}, \frac{1}{8}$일 때 1의 왼쪽과 $\operatorname{Len}_p(c)$를 구하라. $p$의 최적 접두 부호와 견주면 평균 부호어 길이가 얼마나 긴가?
:::

:::solution
**1.** $a \in \operatorname{supp} p$이면 $q(a) > 0$이고, [[shannon-code|섀넌 부호]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
-\frac{\ln q(a)}{\ln d} &\le \operatorname{len}(c(a)) \\
&< -\frac{\ln q(a)}{\ln d} + 1
\end{aligned}
$$
이다. $p(a) > 0$을 곱하여 $a \in \operatorname{supp} p$에 걸쳐 더한다. $\operatorname{supp} p$는 공집합이 아니고 $p(a)$의 합은 $1$이므로, [[average-codeword-length-lower-bound|평균 부호어 길이의 아래 한계]]의 (1)의 (i)에 의해
$$
\begin{aligned}
\frac{L}{\ln d} &\le \operatorname{Len}_p(c) < \frac{L}{\ln d} + 1, \\
L &= -\sum_{a \in \operatorname{supp} p} p(a)\ln q(a)
\end{aligned}
$$
이다. [[relative-entropy|상대 엔트로피와 깁스 부등식]]의 (2)에 의해 $L = \operatorname{H}(p) + \operatorname{D}(p \,\|\, q)$이다.

**2.** 위의 $L$은 $\frac{1}{4}(\ln 2 + 2\ln 2 + 3\ln 2 + 3\ln 2) = \frac{9}{4}\ln 2$이므로 왼쪽은 $\frac{9}{4}$이다. $q$의 값이 모두 $2$의 거듭제곱의 역수이므로 부호어의 길이는 $1, 2, 3, 3$이고
$$
\operatorname{Len}_p(c) = \tfrac{1 + 2 + 3 + 3}{4} = \tfrac{9}{4}
$$
로 왼쪽과 같다. 부호어가 $00, 01, 10, 11$인 접두 부호는 $\operatorname{Len}_p = 2 = \frac{\operatorname{H}(p)}{\ln 2}$이므로 평균 부호어 길이의 아래 한계의 (3)에 의해 $p$의 최적 접두 부호이다. 따라서 $c$의 평균 부호어 길이는 $\frac{1}{4}$ 길고, 이 차이는 $\frac{\operatorname{D}(p \,\|\, q)}{\ln 2}$이다.
:::

:::exercise[부호어를 거꾸로 적은 글자 부호]
$W$가 집합일 때, 길이 $n$인 $w \in W^*$에 대하여 $1 \le i \le n$에서의 값이 $w(n + 1 - i)$인 길이 $n$인 기호열을 $\overline{w}$로 쓰자. 글자 부호 $c : A \to B^*$에 대하여 $\overline{c}(a) = \overline{c(a)}$로 정한 글자 부호를 $\overline{c}$라 한다.

1. $\overline{\overline{w}} = w$이고 $\overline{v \frown w} = \overline{w} \frown \overline{v}$임을 보여라.
2. 모든 $s \in A^*$에서 $\overline{c}^{\,*}(s) = \overline{c^*(\overline{s})}$임을 보이고, $c$가 일의 복호 가능한 것은 정확히 $\overline{c}$가 일의 복호 가능할 때임을 보여라.
3. 부호어가 $1$, $10$, $00$인 글자 부호가 접두 부호는 아니지만 일의 복호 가능함을 보여라.
:::

:::solution
**1.** 첫째 등식은 $n + 1 - (n + 1 - i) = i$에서 나온다. $v$, $w$의 길이를 $m$, $n$이라 하자. 두 변의 길이는 $m + n$으로 같다. $i \le n$이면 $m + n + 1 - i > m$이므로 왼쪽의 $i$번째 기호는 $w(n + 1 - i)$이고, 이것은 $\overline{w}(i)$로 오른쪽의 $i$번째 기호이다. $n < i \le n + m$이면 왼쪽의 $i$번째 기호는 $v(m + n + 1 - i)$이고, 오른쪽의 것은 $\overline{v}(i - n) = v(m + 1 - (i - n))$으로 같다.

**2.** $\operatorname{len}(s)$에 대한 귀납법으로 보인다. $s = \varepsilon$이면 두 변이 모두 $\varepsilon$이다. $s = s' \frown \langle a \rangle$이고 $s'$에서 성립하면, 1에 의해 $\overline{s} = \langle a \rangle \frown \overline{s'}$이고 [[prefix-codes-and-unique-decodability|접두 부호와 일의 복호 가능성]]의 (1)에 의해 $c^*(\overline{s}) = c(a) \frown c^*(\overline{s'})$이므로
$$
\begin{aligned}
\overline{c^*(\overline{s})} &= \overline{c^*(\overline{s'})} \frown \overline{c(a)} \\
&= \overline{c}^{\,*}(s') \frown \overline{c}(a) \\
&= \overline{c}^{\,*}(s)
\end{aligned}
$$
이다.

1의 첫째 등식에 의해 기호열을 거꾸로 적는 함수는 $A^*$에서도 $B^*$에서도 전단사이다. $\overline{c}^{\,*}$는 $A^*$의 거꾸로 적기, $c^*$, $B^*$의 거꾸로 적기를 차례로 합성한 것이므로, $c^*$가 단사인 것은 정확히 $\overline{c}^{\,*}$가 단사일 때이다.

**3.** $1$이 $10$의 앞부분이므로 접두 부호가 아니다. 부호어를 거꾸로 적으면 $1$, $01$, $00$이고 어느 것도 다른 것의 앞부분이 아니다. 글자가 셋이므로 접두 부호와 일의 복호 가능성의 (3)의 (ii)에 의해 거꾸로 적은 글자 부호는 일의 복호 가능하고, 2에 의해 원래의 글자 부호도 그렇다.
:::

:::exercise[균등 분포의 최적 접두 부호]
$A$가 글자를 $m \ge 1$개 갖는 집합이고 $p$가 $A$ 위의 균등 분포라 하자. $k \ge 0$은 $2^k \le m < 2^{k+1}$인 정수이다.

1. 모든 정수 $j$에서 $2^{-j} \ge 1 - \frac{j}{2}$임을 보여라.
2. $\{0, 1\}$ 위의 모든 접두 부호 $c : A \to \{0, 1\}^*$에서
   $$
   \operatorname{Len}_p(c) \ge k + \frac{2(m - 2^k)}{m}
   $$
   임을 보여라.
3. $\operatorname{minLen}_2(p)$가 2의 오른쪽과 같음을 보여라. $m = 1$, $m = 4$, $m = 6$일 때의 값을 적어라.
:::

:::solution
**1.** $j \ge 2$이면 오른쪽이 $0$ 이하이다. $j = 0$과 $j = 1$이면 두 변이 각각 $1$, $\frac{1}{2}$로 같다. $j < 0$이면 $i = -j \ge 1$로 쓸 때 $2^i \ge 1 + i \ge 1 + \frac{i}{2}$이다.

**2.** $j(a) = \operatorname{len}(c(a)) - k$로 쓰자. [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (2)의 (ii)에 의해 $\sum_{a \in A} 2^{-k - j(a)} \le 1$이므로, 1에 의해
$$
\begin{aligned}
2^k &\ge \sum_{a \in A} 2^{-j(a)} \\
&\ge m - \tfrac{1}{2}\sum_{a \in A} j(a)
\end{aligned}
$$
이다. 따라서 $\sum_{a \in A} j(a) \ge 2(m - 2^k)$이고
$$
\begin{aligned}
\operatorname{Len}_p(c) &= k + \tfrac{1}{m}\sum_{a \in A} j(a) \\
&\ge k + \tfrac{2(m - 2^k)}{m}
\end{aligned}
$$
이다.

**3.** $2(m - 2^k) \ge 0$이고 $2^{k+1} - m \ge 1$이며 두 수의 합은 $m$이다. 글자 $2^{k+1} - m$개에 길이 $k$를, 나머지 $2(m - 2^k)$개에 길이 $k + 1$을 주면
$$
\begin{aligned}
&\frac{2^{k+1} - m}{2^k} + \frac{2(m - 2^k)}{2^{k+1}} \\
&\quad = \frac{2^{k+1} - m + m - 2^k}{2^k} = 1
\end{aligned}
$$
이므로 [[kraft-converse|크래프트 부등식의 역]]의 (2)에 의해 이 길이를 갖는 접두 부호가 있다. 그 평균 부호어 길이는 $k + \frac{2(m - 2^k)}{m}$이고, 2에 의해 이 접두 부호가 최적이다.

$m = 1$이면 $k = 0$이고 값은 $0$이다(부호어가 $\varepsilon$ 하나이다). $m = 4$이면 $k = 2$이고 값은 $2$이다. $m = 6$이면 $k = 2$이고 값은 $2 + \frac{4}{6} = \frac{8}{3}$이다.
:::

:::exercise[크래프트 합이 1인 접두 부호가 있는 글자의 개수]
$d = |B| \ge 2$라 하자.

1. 글자 부호 $c : A \to B^*$가 $\operatorname{Kr}(c) = 1$이면 $|A| \equiv 1 \pmod{d - 1}$임을 보여라.
2. 거꾸로 $j \ge 0$이 정수이고 $|A| = 1 + (d - 1)j$이면 $\operatorname{Kr}(c) = 1$인 접두 부호 $c : A \to B^*$가 있음을 보여라.
3. $d = 2$일 때 1의 조건은 무엇을 말하는가? $d = 3$이고 $|A| = 4$이면 모든 접두 부호 $c : A \to B^*$에서 $\operatorname{Kr}(c) < 1$임을 보여라. 이때 크래프트 합이 $\frac{8}{9}$인 접두 부호를 하나 들고, 글자를 하나 더하여 크래프트 합이 $1$인 접두 부호로 넓혀라.
:::

:::solution
**1.** 모든 부호어의 길이가 $n$ 이하인 자연수 $n$을 잡고 $\operatorname{Kr}(c) = 1$의 두 변에 $d^n$을 곱하면
$$
\sum_{a \in A} d^{\,n - \operatorname{len}(c(a))} = d^n
$$
이다. $d \equiv 1 \pmod{d - 1}$이므로 [[congruence-arithmetic|합동은 덧셈, 곱셈과 양립한다]]의 (5)에 의해 $d$의 거듭제곱은 모두 $1$과 합동이고(지수가 $0$이면 $1$ 자신이다), 같은 항목의 (1)을 거듭 쓰면 왼쪽은 $|A|$와 합동이다. 따라서 $|A| \equiv 1 \pmod{d - 1}$이다.

**2.** $1 \le i \le j$인 정수 $i$마다 글자 $d - 1$개에 길이 $i$를 주고, 남은 글자 하나에 길이 $j$를 준다. $j = 0$이면 하나뿐인 글자에 길이 $0$을 주는 것이다. $(d - 1)d^{-i} = d^{-(i-1)} - d^{-i}$이므로
$$
\begin{aligned}
&\sum_{i=1}^{j} (d - 1)d^{-i} + d^{-j} \\
&\quad = (1 - d^{-j}) + d^{-j} = 1
\end{aligned}
$$
이고, [[kraft-converse|크래프트 부등식의 역]]의 (2)에 의해 이 길이를 갖는 접두 부호가 있다.

**3.** $d = 2$이면 $d - 1 = 1$이고 모든 정수가 $1$을 법으로 합동이므로 1은 아무 조건도 주지 않는다.

$d = 3$이고 $|A| = 4$라 하자. $4 - 1 = 3$은 $2$로 나누어떨어지지 않으므로 1에 의해 어떤 글자 부호의 크래프트 합도 $1$이 아니다. 접두 부호 $c$에서는 [[kraft-mcmillan-inequality|크래프트–맥밀런 부등식]]의 (2)의 (ii)에 의해 $\operatorname{Kr}(c) \le 1$이므로 $\operatorname{Kr}(c) < 1$이다.

$B = \{0, 1, 2\}$에서 부호어를 $0$, $1$, $20$, $21$로 정하면 어느 것도 다른 것의 앞부분이 아니고 크래프트 합은 $\frac{2}{3} + \frac{2}{9} = \frac{8}{9}$이다. 다섯째 글자의 부호어를 $22$로 정하면 여전히 접두 부호이고 크래프트 합은 $1$이다. $5 = 1 + 2 \cdot 2$이므로 이것은 2에서 $j = 2$인 경우이다.
:::
