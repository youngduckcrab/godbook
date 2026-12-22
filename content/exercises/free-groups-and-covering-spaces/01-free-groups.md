---
written_by: Claude
status: reviewed
added: 2026-12-22
---

:::exercise[열한 글자의 곱을 줄이고 거듭제곱의 길이 구하기]
$S = \{x, y\}$, $x \ne y$라 하고 자유군 $F(S)$의 원소
$$
\begin{aligned}
g = {}& x\,y\,y^{-1}\,x^{-1}\,x\,y \\
&\cdot x\,y^{-1}\,y\,y\,x^{-1}
\end{aligned}
$$
을 생각한다. 오른쪽은 $F(S)$에서의 열의 곱이다.

1. $g$의 줄인 꼴과 $\operatorname{len}(g)$를 구하라.
2. $g = u \frown c \frown u^{-1}$이고 $c$의 첫 글자가 마지막 글자의 역글자가 아닌 줄인 낱말 $u$, $c$($c \ne \varepsilon$)를 구하고, $\operatorname{len}(g^{10})$을 구하라.
3. $h \in F(S)$이면 $\operatorname{len}(h^2)$은 짝수임을 보여라. 이로부터 $h^2 = g$인 $h \in F(S)$가 없음을 보여라.
:::

:::solution
**1.** 오른쪽 곱의 글자를 차례로 늘어놓은 낱말을 $w$라 하면 $\operatorname{len}(w) = 11$이고, [[free-group|자유군]]의 (3)의 (i)에 의해 $g = \rho(w)$이다. $w$에서 이웃한 역글자 쌍을 다음과 같이 한 번씩 지운다. 화살표마다 글자가 둘 줄어든다.
$$
\begin{aligned}
&x\,(y\,y^{-1})\,x^{-1}\,x\,y\,x\,y^{-1}\,y\,y\,x^{-1} \\
&\to (x\,x^{-1})\,x\,y\,x\,y^{-1}\,y\,y\,x^{-1} \\
&\to x\,y\,x\,(y^{-1}\,y)\,y\,x^{-1} \\
&\to x\,y\,x\,y\,x^{-1}
\end{aligned}
$$
마지막 낱말에는 이웃한 역글자 쌍이 없으므로 줄인 낱말이다. [[word-and-reduced-word|낱말과 줄인 낱말]]의 (6)의 (ii)에 의해 이 낱말이 $\rho(w)$이다. 따라서 $g$의 줄인 꼴은 $x\,y\,x\,y\,x^{-1}$이고 $\operatorname{len}(g) = 5$이다.

**2.** $u = x$, $c = y\,x\,y$로 두면 $u \frown c \frown u^{-1}$은 1에서 구한 줄인 낱말이므로 $g$와 같다. $c$의 첫 글자와 마지막 글자는 둘 다 $(y, 1)$이므로 첫 글자는 마지막 글자의 역글자 $(y, -1)$이 아니다. [[elements-of-a-free-group|자유군의 원소]]의 (1)의 (i)에 의해 이런 쌍은 하나뿐이고, 그 (1)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{len}(g^{10}) &= 10 \cdot \operatorname{len}(c) + 2 \cdot \operatorname{len}(u) \\
&= 30 + 2 = 32
\end{aligned}
$$
이다.

**3.** 자유군의 (5)의 (ii)에서 $g$와 $h$를 둘 다 $h$로 두면 $\operatorname{len}(h) + \operatorname{len}(h) - \operatorname{len}(h^2)$은 짝수이다. $2\operatorname{len}(h)$가 짝수이므로 $\operatorname{len}(h^2)$도 짝수이다. 그런데 $\operatorname{len}(g) = 5$는 홀수이므로 $h^2 = g$일 수 없다.
:::

:::exercise[$S_3$으로 가는 전사인 준동형의 개수]
$S = \{x, y\}$, $x \ne y$라 하자.

1. 준동형 $F(S) \to S_3$은 모두 몇 개인가?
2. $A_3 = \{i, (1\ 2\ 3), (1\ 3\ 2)\}$이라 하자. 함수 $\varphi : S \to S_3$이 정하는 준동형 $\widehat{\varphi}$가 전사가 아닌 것은 정확히, $\varphi(x)$와 $\varphi(y)$가 둘 다 $A_3$에 속하거나, 어떤 호환 $\tau \in S_3$에 대하여 둘 다 $\{i, \tau\}$에 속할 때임을 보여라.
3. 전사인 준동형 $F(S) \to S_3$은 모두 몇 개인가?
:::

:::solution
**1.** [[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)에 의해 준동형 $F(S) \to S_3$ 전체의 집합과 $(S_3)^S$ 사이에 전단사가 있다. $|S_3| = 6$이므로([[order-of-symmetric-group|대칭군의 원소의 개수]]의 (6)) [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 그 개수는 $6^2 = 36$이다.

**2.** 보편 성질의 (2)의 (i)에 의해 $\widehat{\varphi}$의 상은 $K = \langle \varphi(S) \rangle$이다.

$\varphi(x)$와 $\varphi(y)$가 둘 다 $A_3$에 속하거나 둘 다 $\{i, \tau\}$에 속한다고 하자. $A_3$은 [[alternating-group|교대군]]의 (1)에 의해 부분군이고, $\tau^2 = i$이므로 $\{i, \tau\} = \langle \tau \rangle$도 부분군이다. [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $K$는 원소가 $3$개나 $2$개인 부분군에 포함되므로 $K \ne S_3$이다.

거꾸로 $K \ne S_3$이라 하자. [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해 $|K|$는 $6$의 약수이고 $6$이 아니므로 $1$, $2$, $3$ 가운데 하나이다. 교대군의 (7)에 의해 $S_3$의 원소는 $A_3$의 세 원소와 세 호환뿐이다. 호환의 위수는 $2$이고, [[order-divides-group-order|원소의 위수와 군의 위수]]의 (1)에 의해 $K$의 원소의 위수는 $|K|$를 나눈다.

- $|K| = 1$이나 $|K| = 3$이면 $2 \nmid |K|$이므로 $K$에는 호환이 없다. 따라서 $K \subseteq A_3$이다.
- $|K| = 2$이면 $K = \{i, \sigma\}$이고 $\sigma \ne i$의 위수는 $2$를 나누므로 $2$이다. $(1\ 2\ 3)^2 = (1\ 3\ 2) \ne i$이고 $(1\ 3\ 2)^2 = (1\ 2\ 3) \ne i$이므로 $\sigma$는 호환이다.

두 경우 모두 $\varphi(x), \varphi(y) \in K$이므로 원하는 결론을 얻는다.

**3.** 전사가 아닌 것은 순서쌍 $(\varphi(x), \varphi(y))$로 센다. 두 값이 모두 $A_3$에 속하는 쌍은 $3 \cdot 3 = 9$개이다. 두 값이 모두 $A_3$에 속하지는 않는 쌍은 2에 의해 호환 $\tau$ 하나에 대하여 $(\tau, i)$, $(i, \tau)$, $(\tau, \tau)$의 셋이고, 호환이 셋이므로 $3 \cdot 3 = 9$개이다. 호환이 다르면 이 쌍들도 다르다. 따라서 전사가 아닌 것은 $18$개이고, 전사인 준동형은 $36 - 18 = 18$개이다.
:::

:::exercise[$\{xyx, xy\}$와 $\{x^2, xy\}$]
$S = \{x, y\}$, $x \ne y$라 하자.

1. $\{xyx, xy\}$는 $F(S)$의 자유 기저임을 보이고, $x$와 $y$를 $xyx$와 $xy$로 써라.
2. $\{x^2, xy\}$는 $F(S)$에서 자유롭지만 $F(S)$의 자유 기저가 아님을 보여라.
:::

:::solution
[[free-basis-of-a-group|자유 기저]]의 (3)에 의해 $\{x, y\}$는 $F(S)$의 자유 기저이다.

**1.** 자유 기저의 (6)을 두 번 쓴다. $\{x, y\}$에서 $c = y$, $b = x$로 두면 $\{x, xy\}$가 자유 기저이다. 이 자유 기저에서 $c = x$, $b = xy$로 두면 $bc = xyx$이므로 $\{xy, xyx\}$가 자유 기저이다. 또
$$
\begin{aligned}
&(xy)^{-1}(xyx) = x, \\
&(xyx)^{-1}(xy)(xy) \\
&\quad = x^{-1}(xy)^{-1}(xy)(xy) \\
&\quad = x^{-1}(xy) = y
\end{aligned}
$$
이다.

**2.** (자유롭다) $z = xy$로 두면 1에서 본 대로 $\{x, z\}$는 자유 기저이다. $x^2 \ne z$이다. 자유 기저의 (1)의 (i)에 의해, $n \ge 1$이고 $b_1^{\delta_1} \cdots b_n^{\delta_n}$이 $\{x^2, z\}$의 원소로 된 줄인 곱일 때 그 값이 $\varepsilon$이 아님을 보이면 된다. $b_i = x^2$인 자리마다 $(x^2)^{\delta_i}$를 $x^{\delta_i} x^{\delta_i}$로 바꾸면 $x$와 $z$와 그 역원의 곱을 얻는다. 이 곱에서 이웃한 두 자리의 바탕 원소가 같다고 하자. 둘이 한 자리 $(x^2)^{\delta_i}$에서 나왔으면 지수가 같다. 그렇지 않으면 $b_i = b_{i+1}$인 이웃한 두 자리에서 나온 것이고, 처음 곱이 줄인 곱이므로 $\delta_i = \delta_{i+1}$이어서 역시 지수가 같다. 따라서 새 곱은 $\{x, z\}$의 원소로 된 길이가 $1$ 이상인 줄인 곱이고, $\{x, z\}$가 자유로우므로 그 값은 $\varepsilon$이 아니다.

(자유 기저가 아니다) $\varphi(x) = \varphi(y) = [1]$인 함수 $\varphi : S \to \mathbb{Z}_2$가 정하는 준동형 $\widehat{\varphi} : F(S) \to (\mathbb{Z}_2, +)$를 생각한다([[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)). $\widehat{\varphi}(x^2) = [2] = [0]$이고 $\widehat{\varphi}(xy) = [2] = [0]$이므로 $\{x^2, xy\} \subseteq \operatorname{Ker} \widehat{\varphi}$이고, 핵은 부분군이므로 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (2)에 의해 $\langle \{x^2, xy\} \rangle \subseteq \operatorname{Ker} \widehat{\varphi}$이다. 그런데 $\widehat{\varphi}(x) = [1] \ne [0]$이므로 $x$는 이 부분군에 들지 않는다. 곧 $\{x^2, xy\}$는 $F(S)$를 생성하지 않으므로, 자유 기저의 (1)의 (ii)에 의해 자유 기저가 아니다.
:::

:::exercise[두 원소가 생성하기 위한 지수의 조건]
$S = \{x, y\}$, $x \ne y$이고 $a$, $b$, $c$, $d$가 정수라 하자.

1. $\{x^a y^b, x^c y^d\}$가 $F(S)$를 생성하면 $ad - bc = 1$이거나 $ad - bc = -1$임을 보여라.
2. $\{x^3 y^2, xy\}$는 $3 \cdot 1 - 2 \cdot 1 = 1$을 만족하지만 $F(S)$를 생성하지 않음을 보여라.
:::

:::solution
$F(S)$에서 나가는 준동형은 [[universal-property-of-free-groups|자유군의 보편 성질]]의 (1)로 정한다.

**1.** $f(x) = (1, 0)$, $f(y) = (0, 1)$인 준동형 $f : F(S) \to \mathbb{Z} \times \mathbb{Z}$를 생각한다. 여기서 $\mathbb{Z} \times \mathbb{Z}$는 덧셈군 $\mathbb{Z}$ 둘의 [[external-direct-product|직곱]]이다. $f(x^a y^b) = (a, b)$이고 $f(x^c y^d) = (c, d)$이다. $\mathbb{Z} \times \mathbb{Z}$의 원소는 모두 $(m, n) = f(x^m y^n)$이므로 $f$는 전사이다. $\{x^a y^b, x^c y^d\}$가 $F(S)$를 생성하면 [[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 (6)에 의해 $\{(a, b), (c, d)\}$가 $\mathbb{Z} \times \mathbb{Z}$를 생성한다.

$\{p(a, b) + q(c, d) : p, q \in \mathbb{Z}\}$는 $(a, b)$와 $(c, d)$를 품는 부분군이므로 같은 항목의 (2)에 의해 $\mathbb{Z} \times \mathbb{Z}$ 전체이다. 따라서
$$
\begin{gathered}
p(a, b) + q(c, d) = (1, 0), \\
r(a, b) + s(c, d) = (0, 1)
\end{gathered}
$$
인 정수 $p$, $q$, $r$, $s$가 있다. 곧 $pa + qc = 1$, $pb + qd = 0$, $ra + sc = 0$, $rb + sd = 1$이다. 전개하면
$$
\begin{aligned}
&(ps - qr)(ad - bc) \\
&\quad = (pa + qc)(rb + sd) \\
&\qquad - (pb + qd)(ra + sc) \\
&\quad = 1 \cdot 1 - 0 \cdot 0 = 1
\end{aligned}
$$
이다. (가운데 식을 전개하면 $parb$와 $qcsd$는 지워지고 $pasd + qcrb - pbsc - qdra$가 남는다.) 곱이 $1$인 두 정수는 둘 다 $1$이거나 둘 다 $-1$이므로 $ad - bc$는 $1$이거나 $-1$이다.

**2.** $f(x) = (1\ 2\ 3)$, $f(y) = (1\ 2)$인 준동형 $f : F(S) \to S_3$을 생각한다. $(1\ 2\ 3)^3 = i$이고 $(1\ 2)^2 = i$이므로 $f(x^3 y^2) = i$이다. $f(xy) = (1\ 2\ 3)(1\ 2)$를 $\tau$라 하면, $\tau$는 $1$을 $(1\ 2\ 3)(2) = 3$으로, $2$를 $(1\ 2\ 3)(1) = 2$로, $3$을 $(1\ 2\ 3)(3) = 1$로 보내므로 $\tau = (1\ 3)$이고 $\tau^2 = i$이다. 부분집합으로 생성한 부분군의 (6)에 의해
$$
\begin{aligned}
&f(\langle \{x^3 y^2, xy\} \rangle) \\
&\quad = \langle \{i, \tau\} \rangle = \{i, \tau\}
\end{aligned}
$$
이다. 그런데 $f(x) = (1\ 2\ 3)$은 여기에 들지 않으므로 $x \notin \langle \{x^3 y^2, xy\} \rangle$이다. 따라서 $\{x^3 y^2, xy\}$는 $F(S)$를 생성하지 않는다.

1의 조건은 필요조건일 뿐이다. $f : F(S) \to \mathbb{Z} \times \mathbb{Z}$는 글자의 차례를 잊으므로 충분한지는 알려 주지 못한다.
:::

:::exercise[대각행렬과 그 켤레가 생성하는 자유군]
$GL_2(\mathbb{R})$의 원소
$$
a = \begin{pmatrix} 3 & 0 \\ 0 & \tfrac{1}{3} \end{pmatrix}, \quad
C = \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix}
$$
에 대하여 $b = CaC^{-1}$이라 하자. $GL_2(\mathbb{R})$은 $\mathbb{R}^2$에 행렬과 벡터의 곱으로 작용한다. 좌표가 $s$, $t$인 $\mathbb{R}^2$의 벡터를 $(s, t)$로 쓰고
$$
\begin{aligned}
X_a &= \{(s, t) : 3|t| < |s| \text{이거나} \\
&\qquad\quad 3|s| < |t|\}, \\
X_b &= \{(s, t) : |s| < 3|t| \text{이고} \\
&\qquad\quad |t| < 3|s|\}
\end{aligned}
$$
로 둔다.

1. $C^{-1} = \tfrac{1}{2} C$임을 보이고 $b$를 구하라.
2. $0$이 아닌 모든 정수 $k$와 모든 $v \in X_b$에서 $a^k v \in X_a$임을 보여라.
3. $v \in X_a$이면 $Cv \in X_b$이고 $C^{-1}v \in X_b$임을 보여라.
4. $\{a, b\}$는 $GL_2(\mathbb{R})$에서 자유로움을 보여라.
:::

:::solution
**1.** [[matrix-product|행렬의 곱]]을 계산하면 $CC$는 두 대각성분이 $2$이고 나머지 성분이 $0$인 행렬이다. 따라서 $C \cdot \tfrac{1}{2}C = \tfrac{1}{2}C \cdot C = I_2$이고 $C^{-1} = \tfrac{1}{2}C$이다. 그러므로
$$
\begin{aligned}
b &= \tfrac{1}{2}\, C a C \\
&= \tfrac{1}{2} \begin{pmatrix} 3 & \tfrac{1}{3} \\ 3 & -\tfrac{1}{3} \end{pmatrix} \begin{pmatrix} 1 & 1 \\ 1 & -1 \end{pmatrix} \\
&= \begin{pmatrix} \tfrac{5}{3} & \tfrac{4}{3} \\ \tfrac{4}{3} & \tfrac{5}{3} \end{pmatrix}
\end{aligned}
$$
이다.

**2.** $v = (s, t) \in X_b$라 하자. 대각행렬의 곱은 대각성분끼리의 곱이므로 $a^k v = (3^k s, 3^{-k} t)$이다.

- $k \ge 1$이면 $3 \cdot 3^{-k} \le 1$이고 $3 \le 3^k$이므로
  $$
  \begin{aligned}
  3\,|3^{-k} t| &\le |t| < 3|s| \\
  &\le |3^k s|
  \end{aligned}
  $$
  이다.
- $k \le -1$이면 $3 \cdot 3^{k} \le 1$이고 $3 \le 3^{-k}$이므로
  $$
  \begin{aligned}
  3\,|3^{k} s| &\le |s| < 3|t| \\
  &\le |3^{-k} t|
  \end{aligned}
  $$
  이다.

두 경우 모두 $a^k v \in X_a$이다.

**3.** $v = (s, t) \in X_a$라 하면 $Cv = (s + t, s - t)$이다. $3|t| < |s|$라 하자. $|t| < \tfrac{1}{3}|s|$이므로 $|s| > 0$이고, [[triangle-inequality|삼각부등식]]의 (1)에 의해 $|s + t|$와 $|s - t|$는 둘 다 $|s| - |t|$ 이상이고 $|s| + |t|$ 이하이다. 따라서 두 수는 모두 $\tfrac{2}{3}|s|$보다 크고 $\tfrac{4}{3}|s|$보다 작다. $\tfrac{4}{3}|s| < 3 \cdot \tfrac{2}{3}|s|$이므로 둘 가운데 어느 것도 다른 것의 $3$배보다 작다. 곧 $Cv \in X_b$이다. $3|s| < |t|$일 때도 $s$와 $t$의 자리를 바꾸어 같은 계산을 하면 된다.

$X_b$의 조건은 두 좌표에 $\tfrac{1}{2}$을 함께 곱해도 바뀌지 않으므로 $C^{-1}v = \tfrac{1}{2}Cv \in X_b$이다.

**4.** [[ping-pong-lemma|핑퐁 보조정리]]의 가정을 확인한다.

(가) $(s, t)$가 $X_a \cap X_b$에 들면 $3|t| < |s| < 3|t|$이거나 $3|s| < |t| < 3|s|$가 되어 모순이다. 따라서 $X_a \cap X_b = \emptyset$이다. $(1, 1) \in X_b$이므로 $X_a \ne X_b$이다.

(나) 2에서 보였다.

(다) $k$가 $0$이 아닌 정수이고 $v \in X_a$라 하자. $b^k = Ca^kC^{-1}$이다. 3에 의해 $C^{-1}v \in X_b$이고, 2에 의해 $a^k C^{-1} v \in X_a$이며, 다시 3에 의해 $b^k v = C a^k C^{-1} v \in X_b$이다.

따라서 핑퐁 보조정리의 (1)에 의해 $\{a, b\}$는 자유롭다.
:::

:::exercise[행렬을 $A$와 $B$의 줄인 곱으로 쓰기]
$$
A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}, \quad
B = \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix}
$$
이라 하자.

1. $\begin{pmatrix} -27 & -10 \\ -8 & -3 \end{pmatrix}$을 $A$와 $B$의 줄인 곱으로 쓰고, 그렇게 쓰는 방법이 하나뿐임을 보여라.
2. $\begin{pmatrix} 3 & 4 \\ 2 & 3 \end{pmatrix}$은 성분이 정수이고 대각성분이 홀수이며 나머지 두 성분이 짝수이고 $3 \cdot 3 - 4 \cdot 2 = 1$이지만, $\langle \{A, B\} \rangle$의 원소가 아님을 보여라.
:::

:::solution
[[free-group-of-integer-matrices|두 행렬이 생성하는 자유군]]의 (1)에 의해 정수 $k$에 대하여 $A^k$의 오른쪽 위 성분은 $2k$이고 $B^k$의 왼쪽 아래 성분은 $2k$이며, 두 행렬의 대각성분은 $1$, 나머지 한 성분은 $0$이다. 그래서 왼쪽에 $A^{k}$를 곱하면 둘째 행의 $2k$배가 첫째 행에 더해지고, $B^k$를 곱하면 첫째 행의 $2k$배가 둘째 행에 더해진다.

**1.** 주어진 행렬을 $N$이라 하자. 첫째 열의 두 성분의 절댓값이 작아지도록 차례로 곱한다.
$$
\begin{aligned}
A^{-2} N &= \begin{pmatrix} 5 & 2 \\ -8 & -3 \end{pmatrix}, \\
B A^{-2} N &= \begin{pmatrix} 5 & 2 \\ 2 & 1 \end{pmatrix}, \\
A^{-1} B A^{-2} N &= \begin{pmatrix} 1 & 0 \\ 2 & 1 \end{pmatrix} = B
\end{aligned}
$$
따라서
$$
N = A^2 B^{-1} A B
$$
이고, 오른쪽을 $A \cdot A \cdot B^{-1} \cdot A \cdot B$로 읽으면 길이 $5$인 줄인 곱이다. 두 행렬이 생성하는 자유군의 (3)에 의해 $\{A, B\}$는 $\langle \{A, B\} \rangle$의 자유 기저이고 $N \ne I_2$이므로, [[free-basis-of-a-group|자유 기저]]의 (1)의 (iii)에 의해 $N$을 줄인 곱으로 쓰는 방법은 하나뿐이다.

**2.** 성분이 정수이고 두 대각성분이 $4$를 법으로 $1$과 합동이며 나머지 두 성분이 짝수인 $2 \times 2$ 행렬 전체의 집합을 $M$이라 하자. $M$의 두 원소의 곱은
$$
\begin{aligned}
&\begin{pmatrix} p & q \\ r & s \end{pmatrix} \begin{pmatrix} p' & q' \\ r' & s' \end{pmatrix} \\
&\quad = \begin{pmatrix} pp' + qr' & pq' + qs' \\ rp' + sr' & rq' + ss' \end{pmatrix}
\end{aligned}
$$
이다. $qr'$과 $rq'$은 짝수 둘의 곱이므로 $4$의 배수이고, $pp' \equiv ss' \equiv 1 \pmod 4$이다. 또 $pq' + qs'$과 $rp' + sr'$은 짝수이다. 따라서 곱도 $M$에 든다. $I_2$, $A$, $A^{-1}$, $B$, $B^{-1}$은 모두 $M$의 원소이다. $\langle \{A, B\} \rangle$의 원소는 $A$, $B$와 그 역원으로 된 열의 곱이므로([[subgroup-generated-by-a-subset|부분집합으로 생성한 부분군]]의 정의) 열의 길이에 대한 귀납법에 의해 모두 $M$에 든다.

주어진 행렬의 대각성분 $3$은 $4$를 법으로 $1$과 합동이 아니므로 이 행렬은 $M$에 들지 않고, 따라서 $\langle \{A, B\} \rangle$의 원소가 아니다.
:::

:::exercise[랭크가 유한하지 않은 자유군의 자기 준동형]
$\varphi(1) = \varepsilon$이고 모든 $k \in \mathbb{N}$에서 $\varphi(k + 1) = \kappa_{\mathbb{N}}(k)$인 함수 $\varphi : \mathbb{N} \to F(\mathbb{N})$과, 모든 $k \in \mathbb{N}$에서 $h(k) = k + 1$인 함수 $h : \mathbb{N} \to \mathbb{N}$을 생각한다. $f = \widehat{\varphi} : F(\mathbb{N}) \to F(\mathbb{N})$, $g = F(h) : F(\mathbb{N}) \to F(\mathbb{N})$이라 하자.

1. $f \circ g$는 $F(\mathbb{N})$ 위의 항등함수임을 보여라.
2. $f$는 전사이지만 단사가 아니고, $g$는 단사이지만 전사가 아님을 보여라.
3. $\kappa_{\mathbb{N}}(1)$은 $f$의 핵에 들지만 $g$의 상에는 들지 않음을 보이고, $\varepsilon$만이 $f$의 핵과 $g$의 상에 모두 듦을 보여라.
:::

:::solution
**1.** 모든 $k \in \mathbb{N}$에서 $\varphi(h(k)) = \varphi(k + 1) = \kappa_{\mathbb{N}}(k)$이므로 $\varphi \circ h = \kappa_{\mathbb{N}}$이다. [[universal-property-of-free-groups|자유군의 보편 성질]]의 (4)의 (i)과 (3)의 (iii)에 의해
$$
\begin{aligned}
f \circ g &= \widehat{\varphi} \circ F(h) = \widehat{\varphi \circ h} \\
&= \widehat{\kappa_{\mathbb{N}}}
\end{aligned}
$$
이고, 이것은 항등함수이다.

**2.** $w \in F(\mathbb{N})$이면 1에 의해 $w = f(g(w))$이므로 $f$는 전사이다. $g(w) = g(w')$이면 $w = f(g(w)) = f(g(w')) = w'$이므로 $g$는 단사이다. $f(\kappa_{\mathbb{N}}(1)) = \varphi(1) = \varepsilon = f(\varepsilon)$이고 $\kappa_{\mathbb{N}}(1) \ne \varepsilon$이므로 $f$는 단사가 아니다. $h$의 값은 모두 $2$ 이상이어서 $h$는 전사가 아니므로, 보편 성질의 (4)의 (ii)에 의해 $g$는 전사가 아니다.

**3.** $\kappa_{\mathbb{N}}(1) \in \operatorname{Ker} f$는 2에서 보았다. $w$가 $f$의 핵과 $g$의 상에 모두 든다고 하면 $w = g(v)$인 $v \in F(\mathbb{N})$이 있고
$$
v = f(g(v)) = f(w) = \varepsilon
$$
이므로 $w = g(\varepsilon) = \varepsilon$이다. $\varepsilon$은 핵과 상에 모두 든다. $\kappa_{\mathbb{N}}(1)$은 핵에 들고 $\varepsilon$이 아니므로 $g$의 상에 들지 않는다.
:::
