---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[두 점을 기본 영역으로 옮기기]
$w = \frac{3 + i}{8}$, $u = \frac{8 + i}{13}$라 하자.

1. $\gamma \cdot w \in \mathbf{F}$인 $\gamma \in SL_2(\mathbb{Z})$를 하나 구하고, $w$와 $SL_2(\mathbb{Z})$-동치인 $\mathbf{F}$의 점을 모두 구하여라.
2. $u$가 $i$와 $SL_2(\mathbb{Z})$-동치임을 보이고, $w$와 $u$는 $SL_2(\mathbb{Z})$-동치가 아님을 보여라.
:::

:::solution
$S$와 $T^n$의 작용은 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (8)의 것이다. 실수부를 정수만큼 옮기고 $-1/z$를 취하는 일을 번갈아 한다.

1. $|w|^2 = \frac{10}{64}$이므로
   $$
   \begin{aligned}
   S \cdot w &= -\frac{\overline{w}}{|w|^2} = \frac{-12 + 4i}{5}, \\
   T^2S \cdot w &= \frac{-2 + 4i}{5}
   \end{aligned}
   $$
   이다. 둘째 점의 절댓값의 제곱은 $\frac{20}{25} = \frac{4}{5}$이므로
   $$
   ST^2S \cdot w = \frac{5}{4} \cdot \frac{2 + 4i}{5} = \frac{1}{2} + i
   $$
   이다. 이 점은 실수부의 절댓값이 $\frac{1}{2}$이고 절댓값이 $1$보다 크므로 $\mathbf{F}$의 점이다. 따라서
   $$
   \gamma = ST^2S = \begin{pmatrix} -1 & 0 \\ 2 & -1 \end{pmatrix}
   $$
   로 두면 된다. 실제로 $\frac{-w}{2w - 1} = \frac{-3 - i}{-2 + 2i} = \frac{1}{2} + i$이다.

   $w$와 동치인 $\mathbf{F}$의 점은 $z = \frac{1}{2} + i$와 동치인 $\mathbf{F}$의 점이다. [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (3)에 의해 $z$와 다른 그런 점은 $-\overline{z} = -\frac{1}{2} + i$뿐이고, $|\operatorname{Re} z| = \frac{1}{2}$이므로 이 점은 실제로 $z$와 동치이다. 그러므로 답은 $\frac{1}{2} + i$와 $-\frac{1}{2} + i$이다.
2. $|u|^2 = \frac{65}{169} = \frac{5}{13}$이므로
   $$
   \begin{aligned}
   S \cdot u &= \frac{-8 + i}{5}, \\
   T^2S \cdot u &= \frac{2 + i}{5}
   \end{aligned}
   $$
   이다. 둘째 점의 절댓값의 제곱은 $\frac{1}{5}$이므로 $ST^2S \cdot u = -2 + i$이고 $T^2ST^2S \cdot u = i$이다. 곧 $u$는 $i$와 동치이다.

   $w$와 $u$가 동치라면 $i$는 $w$와 동치인 $\mathbf{F}$의 점이다. 그런데 1번에 의해 그런 점은 $\frac{1}{2} + i$와 $-\frac{1}{2} + i$뿐이므로 모순이다.
:::

:::exercise[아랫줄이 (12, 5) 인 원소]
1. 아랫줄이 $(12, 5)$인 $SL_2(\mathbb{Z})$의 원소를 모두 구하여라.
2. 그 가운데 $\gamma \cdot i$의 실수부가 $3$보다 크고 $4$보다 작은 $\gamma$를 모두 구하여라.
:::

:::solution
1. $5 \cdot 5 - 2 \cdot 12 = 1$이므로
   $$
   \gamma_0 = \begin{pmatrix} 5 & 2 \\ 12 & 5 \end{pmatrix}
   $$
   는 $SL_2(\mathbb{Z})$의 원소이고 아랫줄이 $(12, 5)$이다. [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (4)에 의해 아랫줄이 $(12, 5)$인 원소는 정확히 정수 $n$에 대한
   $$
   T^n\gamma_0 = \begin{pmatrix} 5 + 12n & 2 + 5n \\ 12 & 5 \end{pmatrix}
   $$
   이고, 서로 다른 $n$은 서로 다른 원소를 준다.
2. $\gamma_0$의 작용을 셈하면
   $$
   \begin{aligned}
   \gamma_0 \cdot i &= \frac{2 + 5i}{5 + 12i} \\
   &= \frac{(2 + 5i)(5 - 12i)}{169} \\
   &= \frac{70 + i}{169}
   \end{aligned}
   $$
   이다. [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (3)과 (8)에 의해 $T^n\gamma_0 \cdot i = n + \frac{70 + i}{169}$이고, $0 < \frac{70}{169} < 1$이므로 실수부가 $3$과 $4$ 사이인 것은 정확히 $n = 3$일 때이다. 답은
   $$
   T^3\gamma_0 = \begin{pmatrix} 41 & 17 \\ 12 & 5 \end{pmatrix}
   $$
   하나이다.

아랫줄은 $\gamma \cdot i$의 허수부 $\frac{1}{12^2 + 5^2} = \frac{1}{169}$을 정하고, 남은 자유는 정수만큼 옆으로 옮기는 것뿐이다.
:::

:::exercise[두 점 사이의 거리와 허수부]
$z$, $w \in \mathfrak{H}$이고 $\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\gamma \cdot z - \gamma \cdot w \\
   &\quad = \frac{z - w}{(cz + d)(cw + d)}
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   \begin{aligned}
   &\frac{|\gamma \cdot z - \gamma \cdot w|^2}{\operatorname{Im}(\gamma \cdot z)\,\operatorname{Im}(\gamma \cdot w)} \\
   &\quad = \frac{|z - w|^2}{\operatorname{Im} z\,\operatorname{Im} w}
   \end{aligned}
   $$
3. $\gamma \cdot i = i$이고 $\gamma \cdot 2i = 3i$인 $\gamma \in SL_2(\mathbb{Z})$가 없음을 보여라.
:::

:::solution
1. $\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$라 하자. [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (1)에 의해 두 분모는 $0$이 아니다. 통분한 분자는
   $$
   \begin{aligned}
   &(az + b)(cw + d) \\
   &\quad - (aw + b)(cz + d) \\
   &= (ad - bc)(z - w)
   \end{aligned}
   $$
   이고 $ad - bc = 1$이다.
2. 같은 항목의 (2)에 의해
   $$
   \begin{aligned}
   &\operatorname{Im}(\gamma \cdot z)\,\operatorname{Im}(\gamma \cdot w) \\
   &\quad = \frac{\operatorname{Im} z\,\operatorname{Im} w}{|cz + d|^2\,|cw + d|^2}
   \end{aligned}
   $$
   이다. 1번의 등식에서 절댓값의 제곱을 취해 이것으로 나누면 $|cz + d|^2\,|cw + d|^2$이 약분된다.
3. 그런 $\gamma$가 있다면 2번에 $z = i$, $w = 2i$를 넣은 등식의 왼쪽은 $\frac{|i - 3i|^2}{1 \cdot 3} = \frac{4}{3}$이고 오른쪽은 $\frac{|i - 2i|^2}{1 \cdot 2} = \frac{1}{2}$이어서 모순이다.

2번의 값은 두 점을 $\gamma$로 함께 옮겨도 그대로이다. 두 점 사이의 거리 $|z - w|$는 그렇지 않지만, 바뀌는 정도가 두 점의 허수부로 정확히 나타난다.
:::

:::exercise[i 의 궤도에서 허수부가 1/5 인 점]
1. $i$의 궤도 $SL_2(\mathbb{Z}) \cdot i$의 점 가운데 허수부가 $\frac{1}{5}$인 것을 모두 구하여라.
2. $i$의 궤도에 허수부가 $\frac{1}{3}$인 점이 없음을 보여라.
:::

:::solution
$\gamma \in SL_2(\mathbb{Z})$의 아랫줄이 $(c, d)$이면 [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (2)에 의해
$$
\operatorname{Im}(\gamma \cdot i) = \frac{1}{|ci + d|^2} = \frac{1}{c^2 + d^2}
$$
이다.

1. $c^2 + d^2 = 5$인 정수의 순서쌍은 $(1, 2)$, $(1, -2)$, $(2, 1)$, $(2, -1)$과 이들의 부호를 모두 바꾼 것이다. 같은 항목의 (5)에 의해 $\gamma$와 $-\gamma$는 $i$를 같은 점으로 보내므로 앞의 넷만 보면 된다. 아랫줄이 이 넷인 원소를 하나씩 잡으면
   $$
   \begin{aligned}
   \begin{pmatrix} 0 & -1 \\ 1 & 2 \end{pmatrix} \cdot i &= \frac{-2 + i}{5}, \\
   \begin{pmatrix} 0 & -1 \\ 1 & -2 \end{pmatrix} \cdot i &= \frac{2 + i}{5}, \\
   \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} \cdot i &= \frac{2 + i}{5}, \\
   \begin{pmatrix} -1 & 0 \\ 2 & -1 \end{pmatrix} \cdot i &= \frac{-2 + i}{5}
   \end{aligned}
   $$
   이다. 차례로 $\frac{-1}{2 + i}$, $\frac{-1}{-2 + i}$, $\frac{i}{1 + 2i}$, $\frac{-i}{-1 + 2i}$를 셈한 것이다. [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (4)에 의해 아랫줄이 같은 다른 원소는 여기에 $T^n$을 왼쪽에서 곱한 것이므로 점을 $n$만큼 옮길 뿐이다. 따라서 구하는 점은 정확히 정수 $n$에 대한
   $$
   n + \frac{2 + i}{5}, \qquad n + \frac{-2 + i}{5}
   $$
   이다.
2. 그런 점이 있다면 $c^2 + d^2 = 3$인 정수 $c$, $d$가 있다. $c^2$과 $d^2$은 $3$ 이하이므로 $0$이거나 $1$이고, 합은 $2$ 이하여서 모순이다.

1번에서 아랫줄 여덟 개가 점 두 개(와 그것을 정수만큼 옮긴 점)만 준 것은 $i$를 고정하는 원소가 넷이기 때문이다. $\gamma$ 대신 $\gamma S$를 써도 $i$가 가는 점은 같다.
:::

:::exercise[궤도에서 높은 곳에 있는 점의 개수]
$z \in \mathfrak{H}$이고 $y$가 양의 실수라 하자. $\mathcal{O} = SL_2(\mathbb{Z}) \cdot z$로 쓴다.

1. $\{w \in \mathcal{O} : \operatorname{Im} w \ge y,\ 0 \le \operatorname{Re} w < 1\}$이 유한집합임을 보여라.
2. $\{\operatorname{Im} w : w \in \mathcal{O},\ \operatorname{Im} w \ge y\}$가 유한집합임을 보여라.
3. $y \le \operatorname{Im} z$일 때, 1번에서 실수부의 조건을 뺀 집합 $\{w \in \mathcal{O} : \operatorname{Im} w \ge y\}$는 무한집합임을 보여라.
:::

:::solution
1. $w = \gamma \cdot z$이고 $\gamma$의 아랫줄이 $(c, d)$라 하자. [[moebius-action-on-upper-half-plane|상반평면 위의 SL₂(ℤ) 의 작용]]의 (2)에 의해 $\operatorname{Im} w \ge y$인 것은 정확히
   $$
   |cz + d| \le \sqrt{\frac{\operatorname{Im} z}{y}}
   $$
   일 때이다. [[lattice-lower-bound|격자점 mz + n 의 아래 어림]]의 (2)에 의해 이런 정수의 순서쌍 $(c, d)$는 유한 개이다.

   그런 $(c, d)$를 하나 정하자. [[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (4)에 의해 이것을 아랫줄로 갖는 두 원소 $\gamma$, $\gamma'$은 $\gamma' = T^n\gamma$로 이어지고 $\gamma' \cdot z = \gamma \cdot z + n$이다. 실수부가 $0$ 이상이고 $1$보다 작은 두 점의 차가 정수이면 두 점은 같으므로, 아랫줄이 $(c, d)$인 원소가 주는 1번의 점은 많아야 하나이다. 따라서 1번의 집합의 원소의 개수는 위의 순서쌍의 개수 이하이다.
2. 1번의 풀이에 나온 순서쌍 $(c, d)$는 유한 개이고, $\operatorname{Im} w = \frac{\operatorname{Im} z}{|cz + d|^2}$은 $(c, d)$로 정해진다.
3. 모든 정수 $n$에서 $z + n = T^n \cdot z \in \mathcal{O}$이고 허수부는 $\operatorname{Im} z \ge y$이다. 이 점들은 서로 다르다.
:::

:::exercise[고정점을 갖는 원소와 그 위수]
$\gamma = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \in SL_2(\mathbb{Z})$가 $I_2$도 $-I_2$도 아니라 하고 $t = a + d$로 두자.

1. $\gamma \cdot z = z$인 $z \in \mathfrak{H}$가 있는 것은 정확히 $|t| < 2$일 때임을 보여라. 또 이때 그런 $z$가 하나뿐이고 그 허수부가 $\frac{\sqrt{4 - t^2}}{2|c|}$임을 보여라.
2. $|t| < 2$이면 $\gamma$의 위수가 유한하고, $t = -1$, $0$, $1$에 따라 차례로 $3$, $4$, $6$임을 보여라.
:::

:::solution
1. $z \in \mathfrak{H}$라 하자. $cz + d \ne 0$이므로 $\gamma \cdot z = z$인 것은 정확히
   $$
   cz^2 + (d - a)z - b = 0
   $$
   일 때이다.

   $c = 0$이면 $ad = 1$이므로 $a = d$이고 둘은 함께 $1$이거나 함께 $-1$이다. 등식은 $b = 0$이 되는데, $b = 0$이면 $\gamma$가 $I_2$나 $-I_2$이므로 고정점이 없다. 이때 $|t| = 2$이므로 주장과 맞는다.

   $c \ne 0$이라 하자. 등식에 $4c$를 곱하고 $ad - bc = 1$을 쓰면
   $$
   \begin{aligned}
   (2cz + d - a)^2 &= (d - a)^2 + 4bc \\
   &= t^2 - 4
   \end{aligned}
   $$
   이다. $|t| \ge 2$이면 오른쪽이 $0$ 이상인 실수이므로 $2cz + d - a$는 $\sqrt{t^2 - 4}$이거나 $-\sqrt{t^2 - 4}$이고, $z$가 실수가 되어 $\mathfrak{H}$의 점이 아니다. $|t| < 2$이면 등식의 해는
   $$
   \begin{gathered}
   \frac{a - d + i\sqrt{4 - t^2}}{2c}, \\
   \frac{a - d - i\sqrt{4 - t^2}}{2c}
   \end{gathered}
   $$
   둘이고, 허수부가 양수인 것은 그 가운데 정확히 하나이며 그 허수부는 $\frac{\sqrt{4 - t^2}}{2|c|}$이다.
2. $ad - bc = 1$을 쓰면
   $$
   \begin{aligned}
   \gamma^2 &= \begin{pmatrix} a^2 + bc & b(a + d) \\ c(a + d) & d^2 + bc \end{pmatrix} \\
   &= t\gamma - I_2
   \end{aligned}
   $$
   이다. $a^2 + bc = a^2 + ad - 1 = ta - 1$이고 $d^2 + bc$도 같기 때문이다. $t$는 정수이므로 $-1$, $0$, $1$ 가운데 하나이다. 위수는 [[order-of-an-element|원소의 위수]]의 것이다.
   - $t = 0$이면 $\gamma^2 = -I_2$이고 $\gamma^4 = I_2$이다. 위수는 $4$를 나누지만 $\gamma^2 \ne I_2$이므로 $4$이다.
   - $t = 1$이면 $\gamma^2 = \gamma - I_2$이고 $\gamma^3 = \gamma^2 - \gamma = -I_2$, $\gamma^6 = I_2$이다. 위수는 $6$을 나누고, $\gamma^3 \ne I_2$이므로 $1$도 $3$도 아니다. $\gamma^2 = I_2$라면 $\gamma = \gamma^3\gamma^{-2} = -I_2$가 되어 가정과 어긋나므로 $2$도 아니다. 따라서 $6$이다.
   - $t = -1$이면 $\gamma^2 = -\gamma - I_2$이고 $\gamma^3 = -\gamma^2 - \gamma = I_2$이다. $\gamma \ne I_2$이므로 위수는 $3$이다.

위수가 $n$인 원소 $\gamma$에서 $\gamma^k = I_2$이면 $n$이 $k$를 나눈다는 것은 "원소의 위수"의 (2)이다. $t = 2$인 $T$는 고정점이 없고 위수도 무한하다.
:::

:::exercise[S 와 T² 이 생성하는 부분군]
$SL_2(\mathbb{Z})$의 원소 가운데 다음 둘 중 하나를 만족하는 것 전체의 집합을 $H$라 하자.

- (가) $a$, $d$는 홀수이고 $b$, $c$는 짝수이다.
- (나) $a$, $d$는 짝수이고 $b$, $c$는 홀수이다.

여기서 원소는 $\begin{pmatrix} a & b \\ c & d \end{pmatrix}$로 쓴다.

1. $H$가 $SL_2(\mathbb{Z})$의 부분군임을 보여라.
2. $\{S, T^2\}$이 $SL_2(\mathbb{Z})$를 생성하지 않음을 보여라.
3. $h \cdot i = i + 1$인 $h \in H$가 없음을 보여라.
:::

:::solution
1. $I_2$는 (가)를 만족한다. $\gamma$의 역원 $\begin{pmatrix} d & -b \\ -c & a \end{pmatrix}$는 $\gamma$가 (가)이면 (가)를, (나)이면 (나)를 만족한다. 두 원소의 곱은
   $$
   \begin{pmatrix} aa' + bc' & ab' + bd' \\ ca' + dc' & cb' + dd' \end{pmatrix}
   $$
   이다. 두 원소가 모두 (가)이거나 모두 (나)이면, 대각선 위의 두 성분에서는 두 항 가운데 하나가 홀수이고 다른 하나가 짝수이며, 나머지 두 성분에서는 두 항이 모두 짝수이다. 곧 곱은 (가)를 만족한다. 하나가 (가)이고 다른 하나가 (나)이면 같은 셈으로 대각선 위의 두 성분은 짝수, 나머지 두 성분은 홀수이므로 곱은 (나)를 만족한다. [[subgroup-criteria|부분군 판정법]]의 (1)에 의해 $H$는 부분군이다.
2. $S$는 (나), $T^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$는 (가)를 만족하므로 $\{S, T^2\} \subseteq H$이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \{S, T^2\} \rangle \subseteq H$이다. 그런데 $T$는 네 성분 가운데 $c$만 짝수이므로 $H$의 원소가 아니다.
3. $T \cdot i = i + 1$이므로, $h \cdot i = i + 1$이면 [[stabilizer-and-fixed-points|안정자와 고정점]]의 (2)에 의해 $T^{-1}h$는 $i$의 안정자의 원소이다. [[equivalent-points-in-fundamental-domain|기본 영역 안의 동치인 점과 안정자]]의 (4)의 (i)에 의해 안정자는 $\langle S \rangle = \{I_2, S, -I_2, -S\}$이므로 $h$는 $T$, $TS$, $-T$, $-TS$ 가운데 하나이다. $TS = \begin{pmatrix} 1 & -1 \\ 1 & 0 \end{pmatrix}$에서는 $d$만 짝수이므로 이 넷은 모두 (가)도 (나)도 만족하지 않는다.

[[two-generators-of-sl2z|SL₂(ℤ) 의 두 행렬 S, T 와 아랫줄]]의 (2)에서 $T$를 $T^2$으로 바꿀 수 없다는 것이 2번이다. 3번은 그 차이가 상반평면에서도 보인다는 뜻이다. $i$와 $i + 1$은 $SL_2(\mathbb{Z})$로는 옮겨지지만 $H$로는 옮겨지지 않는다.
:::
