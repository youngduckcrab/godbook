---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[크기 줄이기로 드러나는 격자]
$b_1 = (1, 2, 2)$, $b_2 = (3, 0, 3)$, $b_3 = (6, 3, 3)$이 정하는 $\mathbb{R}^3$의 격자를 $\mathfrak{L}$이라 하자.

1. 그람–슈미트 열과 계수 $\mu_{i,j}$, 앞부분의 그람 행렬식 $D_1$, $D_2$, $D_3$과 $\operatorname{covol}(\mathfrak{L})$을 구하라.
2. 이 $\mathbb{Z}$-기저에 크기 줄이기를 하라. 결과는 LLL 축소 기저인가?
3. $\mathfrak{L}$의 가장 짧은 벡터를 모두 구하라.
:::

:::solution
**1.** $\tilde{b}_1 = b_1$이고 $\lVert \tilde{b}_1 \rVert^2 = 9$이다. $\langle b_2, b_1 \rangle = 9$이므로 $\mu_{2,1} = 1$이고 $\tilde{b}_2 = b_2 - b_1 = (2, -2, 1)$, $\lVert \tilde{b}_2 \rVert^2 = 9$이다. $\langle b_3, \tilde{b}_1 \rangle = 18$, $\langle b_3, \tilde{b}_2 \rangle = 9$이므로 $\mu_{3,1} = 2$, $\mu_{3,2} = 1$이고
$$
\begin{aligned}
\tilde{b}_3 &= b_3 - 2\tilde{b}_1 - \tilde{b}_2 \\
&= (2, 1, -2)
\end{aligned}
$$
이며 $\lVert \tilde{b}_3 \rVert^2 = 9$이다. [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 (2)에 의해 $D_1 = 9$, $D_2 = 81$, $D_3 = 729$이고 $\operatorname{covol}(\mathfrak{L}) = 3 \cdot 3 \cdot 3 = 27$이다.

**2.** [[size-reduction|크기 줄이기]]의 (2)를 따른다. $i = 2$, $j = 1$에서 $m = \bigl\lfloor 1 + \frac{1}{2} \bigr\rfloor = 1$이므로 $b_2$는 $(2, -2, 1)$이 된다. $i = 3$, $j = 2$에서도 $m = 1$이므로 $b_3$은 $(6, 3, 3) - (2, -2, 1) = (4, 5, 2)$가 된다. 새 $b_2$의 $\mu_{2,1}$은 $0$이므로 $\mu_{3,1}$은 $2$ 그대로이고, $j = 1$에서 $m = 2$를 빼면 $b_3$은 $(4, 5, 2) - (2, 4, 4) = (2, 1, -2)$가 된다.

결과는 그람–슈미트 열 $\tilde{b}_1, \tilde{b}_2, \tilde{b}_3$ 자신이다. 모든 계수가 $0$이고 $9 \ge \frac{3}{4} \cdot 9$이므로 로바스 조건도 성립한다. 따라서 [[lll-reduced-basis|LLL 축소 기저]]이다.

**3.** 2에 의해 $\mathfrak{L}$의 원소는 $m_1\tilde{b}_1 + m_2\tilde{b}_2 + m_3\tilde{b}_3$($m_i \in \mathbb{Z}$)이고, 세 벡터가 직교하므로 노름의 제곱은 $9(m_1^2 + m_2^2 + m_3^2)$이다. $0$이 아닌 원소에서 최솟값은 $9$이고, 가장 짧은 벡터는 $\pm(1, 2, 2)$, $\pm(2, -2, 1)$, $\pm(2, 1, -2)$의 여섯 개이다.
:::

:::exercise[평면에서 첫 벡터의 한계]
$W$는 $\mathbb{R}^n$의 $2$차원 부분공간이고 $M$은 $W$의 격자이며 $b_1, b_2$는 $M$의 LLL 축소 기저이다.

1. $0$이 아닌 모든 $x \in M$에서 $\lVert b_1 \rVert^2 \le \dfrac{4}{3}\lVert x \rVert^2$임을 보여라.
2. $\mathbb{R}^2$의 격자와 그 LLL 축소 기저로, 어떤 $x$에서 1의 등호가 성립하는 예를 들어라.
3. LLL 축소 기저의 (2)를 $k = 2$로 쓴 것과 견주어라.
:::

:::solution
**1.** $\beta = \lVert b_1 \rVert^2$, $\mu = \mu_{2,1}$로 두자. $|\mu| \le \frac{1}{2}$이다. $\tilde{b}_1 = b_1$과 $\tilde{b}_2$는 직교하므로 로바스 조건은 $\lVert \tilde{b}_2 \rVert^2 + \mu^2\beta \ge \frac{3}{4}\beta$이다. $x = m_1b_1 + m_2b_2$($m_1, m_2 \in \mathbb{Z}$)라 하면 [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 (1)에 의해
$$
\lVert x \rVert^2 = (m_1 + \mu m_2)^2\beta + m_2^2\lVert \tilde{b}_2 \rVert^2
$$
이다. $m_2$에 따라 나눈다.

- $m_2 = 0$이면 $m_1 \ne 0$이므로 $\lVert x \rVert^2 \ge \beta$이다.
- $|m_2| = 1$이면 $|m_1 \pm \mu| \ge |\mu|$이다. $m_1 = 0$이면 같고, $m_1 \ne 0$이면 왼쪽이 $1 - |\mu| \ge \frac{1}{2} \ge |\mu|$ 이상이기 때문이다. 따라서 $\lVert x \rVert^2 \ge \mu^2\beta + \lVert \tilde{b}_2 \rVert^2 \ge \frac{3}{4}\beta$이다.
- $|m_2| \ge 2$이면 $\lVert x \rVert^2 \ge 4\lVert \tilde{b}_2 \rVert^2 \ge 4\bigl(\frac{3}{4} - \mu^2\bigr)\beta \ge 2\beta$이다.

어느 경우나 $\lVert x \rVert^2 \ge \frac{3}{4}\beta$이다.

**2.** $b_1 = (2, 0)$, $b_2 = (1, \sqrt{2})$로 두자. $\mu = \frac{2}{4} = \frac{1}{2}$이고 $\tilde{b}_2 = (0, \sqrt{2})$이다. 로바스 조건은 $2 + \frac{1}{4} \cdot 4 = 3 \ge \frac{3}{4} \cdot 4$로 등호로 성립하므로 LLL 축소 기저이다. $x = b_2$에서 $\lVert x \rVert^2 = 3$이고 $\frac{4}{3} \cdot 3 = 4 = \lVert b_1 \rVert^2$이다.

**3.** [[lll-reduced-basis|LLL 축소 기저]]의 (2)는 $k = 2$에서 $\lVert b_1 \rVert^2 \le 2\lVert x \rVert^2$을 준다. 1은 이 $2$를 $\frac{4}{3}$로 줄이고, 2는 더 줄일 수 없음을 보인다.
:::

:::exercise[$x^2 + 2y^2$의 꼴로 쓰기]
$m$은 자연수이고 $u$는 $u^2 + 2$가 $m$의 배수인 정수이다. $\mathbb{R}^2$의 벡터 $(m, 0)$과 $(u, \sqrt{2})$가 정하는 격자를 $\mathfrak{N}$이라 하자.

1. $\mathfrak{N}$의 원소는 $x_1 \equiv ux_2 \pmod m$인 정수 $x_1$, $x_2$로 $(x_1, \sqrt{2}\,x_2)$로 쓰이고, 그 노름의 제곱은 $m$의 배수임을 보여라.
2. $\mathfrak{N}$의 LLL 축소 기저의 첫 벡터의 노름의 제곱은 $m$이거나 $2m$임을 보여라.
3. $m = x^2 + 2y^2$인 정수 $x$, $y$가 있음을 보여라.
4. $m = 57$, $u = 32$일 때 위의 $\mathbb{Z}$-기저에서 LLL 알고리즘을 하여 $57$을 $x^2 + 2y^2$의 꼴로 써라.
:::

:::solution
**1.** $j(m, 0) + x_2(u, \sqrt{2}) = (jm + ux_2, \sqrt{2}\,x_2)$이므로 $x_1 = jm + ux_2$로 두면 앞의 말이 된다. $x_1^2 \equiv u^2x_2^2 \pmod m$이므로
$$
\begin{aligned}
x_1^2 + 2x_2^2 &\equiv (u^2 + 2)x_2^2 \\
&\equiv 0 \pmod m
\end{aligned}
$$
이다.

**2.** 여부피는 $\sqrt{2}\,m$이다. 첫 벡터를 $b_1$이라 하면 [[lll-reduced-basis|LLL 축소 기저]]의 (2)의 둘째 부등식을 $k = 2$로 써서 $\lVert b_1 \rVert^4 \le 2 \cdot 2m^2 = 4m^2$, 곧 $\lVert b_1 \rVert^2 \le 2m$이다. $b_1 \ne 0$이고 1에 의해 $\lVert b_1 \rVert^2$은 $m$의 배수이므로 $m$이거나 $2m$이다.

**3.** [[lll-algorithm|LLL 알고리즘]]의 (2)에 의해 $\mathfrak{N}$에는 LLL 축소 기저가 있다. 첫 벡터를 $(x_1, \sqrt{2}\,x_2)$라 하자. 노름의 제곱이 $m$이면 $x = x_1$, $y = x_2$로 둔다. $2m$이면 $x_1^2 = 2m - 2x_2^2$이 짝수이므로 $x_1$은 짝수이고, $x_1 = 2z$로 두면 $4z^2 + 2x_2^2 = 2m$에서 $m = x_2^2 + 2z^2$이다.

**4.** $32^2 + 2 = 1026 = 18 \cdot 57$이다. $(x_1, \sqrt{2}\,x_2)$를 $[x_1, x_2]$로 줄여 쓰면 내적은 $[x_1, x_2]$와 $[y_1, y_2]$에서 $x_1y_1 + 2x_2y_2$이다.

- 처음은 $[57, 0]$, $[32, 1]$이다. $\mu_{2,1} = \frac{32}{57}$이므로 $1$배를 빼서 $[57, 0]$, $[-25, 1]$이 된다. $625 + 2 = 627 < \frac{3}{4} \cdot 3249$이므로 맞바꾼다.
- $[-25, 1]$, $[57, 0]$에서 $\mu_{2,1} = -\frac{1425}{627} = -2.27\cdots$이므로 $-2$배를 빼서 둘째가 $[57, 0] + 2[-25, 1] = [7, 2]$가 된다. $49 + 8 = 57 < \frac{3}{4} \cdot 627$이므로 맞바꾼다.
- $[7, 2]$, $[-25, 1]$에서 $\mu_{2,1} = \frac{-175 + 4}{57} = -3$이므로 $-3$배를 빼서 둘째가 $[-4, 7]$이 된다. $16 + 98 = 114 \ge \frac{3}{4} \cdot 57$이므로 끝난다.

첫 벡터는 $[7, 2]$이고 $57 = 7^2 + 2 \cdot 2^2$이다.
:::

:::exercise[처음 기저로 어림하는 맞바꾸기의 횟수]
$M$은 $k = \dim W \ge 2$인 부분공간 $W$의 격자이다. $\mathbb{Z}$-기저 $b_1, \dots, b_k$에서 시작한 LLL 알고리즘이 맞바꾸기를 $t$번 하고 끝났고, 처음 기저의 앞부분의 그람 행렬식이 $D_0, \dots, D_k$라 하자.

1. $M$이 정수 격자이면 $\bigl(\frac{4}{3}\bigr)^t \le D_1D_2\cdots D_{k-1}$임을 보여라.
2. $\mathbb{Z}^3$에 포함되는 격자의 $\mathbb{Z}$-기저 $(1, 0, 0)$, $(30, 7, 0)$, $(41, 52, 9)$에서 시작할 때, 1이 주는 $t$의 한계와 LLL 알고리즘의 (3)이 주는 한계를 각각 구하라. 실제로는 맞바꾸기를 몇 번 하는가?
3. $\mathbb{R}^2$의 벡터 $\frac{1}{10}(3, 1)$, $\frac{1}{10}(8, 3)$에서 시작하는 경우를 계산하여, 1에서 정수 격자라는 가정을 뺄 수 없음을 보여라.
:::

:::solution
**1.** 도중의 $\mathbb{Z}$-기저마다 $D_1D_2\cdots D_{k-1}$을 생각한다. [[size-reduction|크기 줄이기]]의 (1)에 의해 크기 줄이기는 그람–슈미트 열을 바꾸지 않으므로, [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 (2)에 의해 이 곱도 바꾸지 않는다. $i$와 $i + 1$번째 벡터의 맞바꾸기 한 번은 [[lll-algorithm|LLL 알고리즘]]의 (1)의 (ii)에 의해 $D_i$를 $\frac{3}{4}D_i$보다 작게 하고 나머지는 그대로 둔다. $1 \le i \le k - 1$이므로 곱은 $\frac{3}{4}$배보다 작아진다. 끝난 뒤의 곱을 $P'$이라 하면
$$
P' \le \Bigl(\frac{3}{4}\Bigr)^t D_1D_2\cdots D_{k-1}
$$
이다. $M$이 정수 격자이면 격자 기저의 그람–슈미트 열의 (5)의 (i)에 의해 끝난 뒤의 그람 행렬식도 자연수이므로 $P' \ge 1$이고, 원하는 부등식을 얻는다.

**2.** 그람–슈미트 열은 $(1, 0, 0)$, $(0, 7, 0)$, $(0, 0, 9)$이므로 $D_1 = 1$, $D_2 = 49$이다. $\bigl(\frac{4}{3}\bigr)^{13} = 42.0\cdots$, $\bigl(\frac{4}{3}\bigr)^{14} = 56.1\cdots$이므로 1은 $t \le 13$을 준다. 노름의 제곱은 $1$, $949$, $4466$이므로 LLL 알고리즘의 (3)에는 $A = 4466$을 넣고, $t \le 3 \cdot \dfrac{\ln 4466}{\ln(4/3)} = 87.6\cdots$에서 $t \le 87$을 얻는다.

실제로 크기 줄이기를 하면 둘째는 $(0, 7, 0)$이 된다. 셋째는 $\frac{52}{7} = 7.42\cdots$이므로 $7$배를 빼서 $(41, 3, 9)$가 되고, 이어 첫째의 $41$배를 빼서 $(0, 3, 9)$가 된다. 로바스 조건은 $49 \ge \frac{3}{4}$과 $9 + 81 \ge \frac{3}{4} \cdot 49$로 모두 성립한다. 맞바꾸기는 $0$번이다.

**3.** 노름의 제곱을 $100$배 하여 적자. $\mu_{2,1} = \frac{27}{10}$이므로 $3$배를 빼서 둘째는 $\frac{1}{10}(-1, 0)$이 된다. $1 < \frac{3}{4} \cdot 10$이므로 맞바꾼다. $\frac{1}{10}(-1, 0)$, $\frac{1}{10}(3, 1)$에서 $\mu_{2,1} = -3$이므로 둘째는 $\frac{1}{10}(0, 1)$이 되고, $1 \ge \frac{3}{4}$이므로 끝난다. $t = 1$이다. 그런데 처음의 $D_1$은 $\frac{10}{100} = \frac{1}{10}$이고 $\frac{4}{3} > \frac{1}{10}$이므로 1의 부등식이 성립하지 않는다. 1의 증명에서 $P' \ge 1$이 깨진 것이다. 여기서 $P' = \frac{1}{100}$이다.
:::

:::exercise[3차원 유니모듈러 격자의 첫 벡터]
$\mathfrak{L}$은 $\mathbb{R}^3$의 유니모듈러 격자이고 $b_1, b_2, b_3$은 $\mathfrak{L}$의 LLL 축소 기저이다.

1. $\lVert b_1 \rVert^2$은 $1$이거나 $2$임을 보여라.
2. $\lVert b_1 \rVert^2 = 2$라 하면 $D_2 = 2$이고 $\mu_{2,1} = 0$이어야 함을 보여라.
3. $\lVert b_1 \rVert = 1$임을 보여라.
4. $3$을 $8$로 바꾸면 3의 결론은 언제나 성립하는가?
:::

:::solution
**1.** 정수 격자이므로 $\lVert b_1 \rVert^2$은 자연수이다. 여부피가 $1$이므로 [[lll-reduced-basis|LLL 축소 기저]]의 (2)의 둘째 부등식을 $k = 3$으로 쓰면 $\lVert b_1 \rVert^6 \le 2^3$이고 $\lVert b_1 \rVert^2 \le 2$이다.

**2.** [[gram-schmidt-of-a-lattice-basis|격자 기저의 그람–슈미트 열]]의 (2)와 (5)의 (i)에 의해 $D_1 = 2$이고 $D_2$는 자연수이며 $D_3 = 1$이다. 따라서
$$
\begin{gathered}
\lVert \tilde{b}_1 \rVert^2 = 2, \quad \lVert \tilde{b}_2 \rVert^2 = \frac{D_2}{2}, \\
\lVert \tilde{b}_3 \rVert^2 = \frac{1}{D_2}
\end{gathered}
$$
이다. LLL 축소 기저의 (1)에 의해 $2 \le 2 \cdot \frac{D_2}{2}$이고 $2 \le 4 \cdot \frac{1}{D_2}$이다. 앞에서 $D_2 \ge 2$, 뒤에서 $D_2 \le 2$이므로 $D_2 = 2$이고 $\lVert \tilde{b}_2 \rVert^2 = 1$이다.

격자 기저의 그람–슈미트 열의 (5)의 (iii)에 의해 $D_1\mu_{2,1} = 2\mu_{2,1}$은 정수이고, 크기가 줄어들었으므로 $|\mu_{2,1}| \le \frac{1}{2}$이다. 그래서 $\mu_{2,1}$은 $0$이거나 $\pm\frac{1}{2}$이다. $\pm\frac{1}{2}$이면 $\lVert b_2 \rVert^2 = 1 + \frac{1}{4} \cdot 2 = \frac{3}{2}$이 되어 정수 격자라는 것에 어긋난다. 따라서 $\mu_{2,1} = 0$이다.

**3.** $\lVert b_1 \rVert^2 = 2$이면 2에 의해 $i = 1$에서의 로바스 조건의 왼쪽은 $\lVert \tilde{b}_2 \rVert^2 = 1$이고 오른쪽은 $\frac{3}{4} \cdot 2 = \frac{3}{2}$이다. 조건이 성립하지 않으므로 LLL 축소 기저라는 것에 어긋난다. 1에 의해 $\lVert b_1 \rVert^2 = 1$이다.

**4.** 그렇지 않다. [[e8-lattice|격자 𝔏(E₈)]]의 (1), (2)에 의해 $\mathfrak{L}(\mathrm{E}_8)$은 $\mathbb{R}^8$의 유니모듈러 격자이고 $0$이 아닌 원소의 노름의 제곱은 $2$ 이상이다. [[lll-algorithm|LLL 알고리즘]]의 (2)에 의해 LLL 축소 기저가 있고, 그 첫 벡터의 노름은 $1$일 수 없다.
:::

:::exercise[충분히 가까우면 가장 가까운 점을 얻는다]
$b_1, \dots, b_k$는 $W$의 격자 $M$의 LLL 축소 기저이고 $v$는 $M$의 가장 짧은 벡터이다. $t \in W$이고, $y \in M$이
$$
\lVert t - y \rVert < 2^{-(k+1)/2}\lVert v \rVert
$$
를 만족한다고 하자.

1. $y$는 $t$에 가장 가까운 $M$의 원소이고, 그런 원소는 $y$ 하나뿐임을 보여라.
2. $t$에 가까운 평면 알고리즘을 쓴 결과는 $y$임을 보여라.
3. $b_1 = (3, 0)$, $b_2 = (1, 3)$과 $t = \bigl(\frac{22}{5}, \frac{7}{2}\bigr)$에서 가까운 평면 알고리즘을 하고, 결과가 위의 가정을 만족함을 확인하라.
:::

:::solution
**1.** $k \ge 1$이므로 $2^{-(k+1)/2} \le \frac{1}{2}$이고 $\lVert t - y \rVert < \frac{1}{2}\lVert v \rVert$이다. $z \in M$이 $y$와 다르면 $z - y$는 $0$이 아닌 $M$의 원소이므로 $\lVert z - y \rVert \ge \lVert v \rVert$이고, [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (3)에 의해
$$
\begin{aligned}
\lVert t - z \rVert &\ge \lVert z - y \rVert - \lVert t - y \rVert \\
&> \frac{1}{2}\lVert v \rVert > \lVert t - y \rVert
\end{aligned}
$$
이다.

**2.** [[lll-reduced-basis|LLL 축소 기저]]의 (1)에 의해 모든 $i$에서 $\lVert b_1 \rVert^2 \le 2^{i-1}\lVert \tilde{b}_i \rVert^2 \le 2^{k-1}\lVert \tilde{b}_i \rVert^2$이다. $b_1$은 $0$이 아닌 $M$의 원소이므로 $\lVert v \rVert \le \lVert b_1 \rVert \le 2^{(k-1)/2}\lVert \tilde{b}_i \rVert$이고
$$
\begin{aligned}
\lVert t - y \rVert &< 2^{-(k+1)/2} \cdot 2^{(k-1)/2}\lVert \tilde{b}_i \rVert \\
&= \frac{1}{2}\lVert \tilde{b}_i \rVert
\end{aligned}
$$
이다. $t - y = \alpha_1\tilde{b}_1 + \cdots + \alpha_k\tilde{b}_k$로 쓰면 $\tilde{b}_i$들이 직교하므로 $|\alpha_i|\lVert \tilde{b}_i \rVert \le \lVert t - y \rVert$이고, 따라서 모든 $i$에서 $|\alpha_i| < \frac{1}{2}$이다. [[nearest-plane-algorithm|가까운 평면 알고리즘]]의 (1)에 의해 이런 $M$의 원소는 알고리즘의 결과 하나뿐이므로 결과는 $y$이다.

**3.** $\mu_{2,1} = \frac{1}{3}$, $\tilde{b}_2 = (0, 3)$이고 $1 + 9 = 10 \ge \frac{3}{4} \cdot 9$이므로 LLL 축소 기저이다. $r_2 = t$에서
$$
c_2 = \Bigl\lfloor \frac{21/2}{9} + \frac{1}{2} \Bigr\rfloor = \Bigl\lfloor \frac{5}{3} \Bigr\rfloor = 1
$$
이고 $r_1 = \bigl(\frac{17}{5}, \frac{1}{2}\bigr)$이다. 이어
$$
c_1 = \Bigl\lfloor \frac{51/5}{9} + \frac{1}{2} \Bigr\rfloor = \Bigl\lfloor \frac{49}{30} \Bigr\rfloor = 1
$$
이므로 결과는 $y = b_1 + b_2 = (4, 3)$이다.

$m_1b_1 + m_2b_2$의 노름의 제곱은 $(3m_1 + m_2)^2 + 9m_2^2$이다. $m_2 \ne 0$이면 $9$ 이상이고, $m_2 = 0$이고 $m_1 \ne 0$이면 $9m_1^2 \ge 9$이므로 $\lVert v \rVert = 3$이다. $k = 2$이므로 가정은 $\lVert t - y \rVert^2 < \frac{9}{8}$이고, $\lVert t - y \rVert^2 = \frac{4}{25} + \frac{1}{4} = \frac{41}{100}$이므로 성립한다.
:::

:::exercise[황금비의 정수 관계]
$\varphi = \dfrac{1 + \sqrt{5}}{2}$라 하자. $\varphi^2 = \varphi + 1$이므로 $r = (1, 1, -1)$은 $1, \varphi, \varphi^2$의 정수 관계이다. LLL 의 응용의 (2)를 $d = 2$, $\theta_0 = 1$, $\theta_1 = \varphi$, $\theta_2 = \varphi^2$에 쓴다. $b_1 = (m, s)$는 $M_N$의 LLL 축소 기저의 첫 벡터이다.

1. $\lVert b_1 \rVert^2 \le 21$이고 $|m_0 + m_1\varphi + m_2\varphi^2| < \dfrac{6.1}{N}$임을 보여라.
2. $A$, $B$가 정수이고 $|A| \le 6$, $|B| \le 6$이며 둘 다 $0$은 아니면 $|A + B\varphi| > \dfrac{1}{10}$임을 보여라.
3. $N \ge 61$이면 $m$은 $r$의 정수배임을 보여라.
:::

:::solution
**1.** $\lVert r \rVert^2 = 3$이고 $1 + \frac{d+1}{4} = \frac{7}{4}$이므로 [[applications-of-lll|LLL 의 응용]]의 (2)의 (ii)에 의해 $\lVert b_1 \rVert^2 \le 2^2 \cdot \frac{7}{4} \cdot 3 = 21$이다. (i)에 의해
$$
\begin{aligned}
&|m_0 + m_1\varphi + m_2\varphi^2| \\
&\quad \le \frac{1}{N}\sqrt{\frac{7}{4} \cdot 21} = \frac{\sqrt{36.75}}{N}
\end{aligned}
$$
이고 $6.1^2 = 37.21 > 36.75$이다.

**2.** $\varphi' = \dfrac{1 - \sqrt{5}}{2}$로 두면 $\varphi + \varphi' = 1$, $\varphi\varphi' = -1$이므로
$$
\begin{aligned}
&(A + B\varphi)(A + B\varphi') \\
&\quad = A^2 + AB - B^2
\end{aligned}
$$
은 정수이다. $\sqrt{5}$는 무리수이므로([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)) $\varphi$와 $\varphi'$도 무리수이고, $A$, $B$가 둘 다 $0$은 아니므로 두 인수는 $0$이 아니다. 따라서 곱의 절댓값은 $1$ 이상이다. $2 < \sqrt{5} < 2.24$이므로 $|\varphi'| < 0.62$이고 $|A + B\varphi'| < 6 + 6 \cdot 0.62 < 10$이다. 그러므로 $|A + B\varphi| > \frac{1}{10}$이다.

**3.** $\varphi^2 = \varphi + 1$이므로 $A = m_0 + m_2$, $B = m_1 + m_2$로 두면
$$
m_0 + m_1\varphi + m_2\varphi^2 = A + B\varphi
$$
이다. $A^2 \le 2(m_0^2 + m_2^2) \le 2\lVert b_1 \rVert^2 \le 42$이므로 $|A| \le 6$이고, 같은 까닭으로 $|B| \le 6$이다. $N \ge 61$이면 1에 의해 $|A + B\varphi| < \frac{6.1}{61} = \frac{1}{10}$이다. 2에 의해 $A = B = 0$이어야 하므로 $m_0 = m_1 = -m_2$이고 $m = -m_2\,r$이다. LLL 의 응용의 (2)의 (iii)이 있다고만 말한 $N_0$을 이 경우에는 $61$로 잡을 수 있다.
:::
