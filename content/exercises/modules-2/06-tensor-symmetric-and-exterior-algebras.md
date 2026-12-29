---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-more-algebra
    loc: "Lemma 0626, 0663, more-algebra.tex:6641–6665 — 문제 '준동형 하나로 차수를 낮추기'와 같은 발상(코쥘 복합체에서 f = de + ed 이므로 f_i 를 곱하는 사상이 호몰로지에서 0 이다)"
added: 2026-12-29
---

:::exercise[순환군 두 개의 직합의 2차 거듭제곱]
$m$, $n$이 자연수이고 $d = \gcd(m, n)$이며 $M = \mathbb{Z}_m \oplus \mathbb{Z}_n$을 $\mathbb{Z}$-가군으로 본다.

1. $\mathsf{T}^2(M)$과 $\operatorname{Sym}^2(M)$을 순환군의 직합으로 나타내어라.
2. $|\mathsf{T}^2(M)| = |\operatorname{Sym}^2(M)| \cdot \bigl|\textstyle\bigwedge^2 M\bigr|$임을 보여라.
3. $m = 4$, $n = 6$일 때 세 군의 원소의 개수를 구하라.
:::

:::solution
**1.** $\mathsf{T}^2(M) = M \otimes_{\mathbb{Z}} M$이다. [[tensor-product-and-direct-sums|텐서곱과 직합]]의 (2)를 두 자리에 차례로 쓰고 [[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (5)를 쓰면
$$
\begin{aligned}
&\mathsf{T}^2(M) \\
&\ \cong (\mathbb{Z}_m \otimes \mathbb{Z}_m) \oplus (\mathbb{Z}_m \otimes \mathbb{Z}_n) \\
&\quad \oplus (\mathbb{Z}_n \otimes \mathbb{Z}_m) \oplus (\mathbb{Z}_n \otimes \mathbb{Z}_n) \\
&\ \cong \mathbb{Z}_m \oplus \mathbb{Z}_d \oplus \mathbb{Z}_d \oplus \mathbb{Z}_n
\end{aligned}
$$
이다. 여기서 $\otimes$는 $\otimes_{\mathbb{Z}}$이다.

$\operatorname{Sym}^2(M)$을 구하자. $\varphi : \mathbb{Z}^2 \to M$이 $\varphi(a, b) = ([a], [b])$인 전사 준동형이면 핵 $K$는 $me_1$, $ne_2$로 생성된다. [[symmetric-algebra-of-a-module|대칭 거듭제곱과 대칭 대수]]의 (4)의 (iii)에 의해 $\operatorname{Sym}^2(\mathbb{Z}^2)$은 $e_1e_1$, $e_1e_2$, $e_2e_2$를 기저로 갖고, (5)의 (ii)에 의해 $\operatorname{Sym}^2(\varphi)$는 전사이고 그 핵은 $x \in K$, $y \in \mathbb{Z}^2$인 $xy$ 전체가 생성한다. $xy$는 $x$와 $y$에 대해 선형이므로 $x$는 $me_1$, $ne_2$, $y$는 $e_1$, $e_2$만 보아도 된다. 따라서 핵은
$$
m\,e_1e_1, \quad m\,e_1e_2, \quad n\,e_1e_2, \quad n\,e_2e_2
$$
로 생성된다. $m\mathbb{Z} + n\mathbb{Z} = d\mathbb{Z}$이므로 핵은 $m\,e_1e_1$, $d\,e_1e_2$, $n\,e_2e_2$로 생성되고
$$
\operatorname{Sym}^2(M) \cong \mathbb{Z}_m \oplus \mathbb{Z}_d \oplus \mathbb{Z}_n
$$
이다.

**2.** [[exterior-powers-of-sums-and-quotients|직합과 몫의 외거듭제곱]]의 (5)에 의해 $\bigwedge^2 M \cong \mathbb{Z}_d$이다. 1에 의해 $|\mathsf{T}^2(M)| = md^2n = (mdn) \cdot d$이고, $mdn = |\operatorname{Sym}^2(M)|$, $d = \bigl|\bigwedge^2 M\bigr|$이다.

**3.** $d = 2$이므로 $|\mathsf{T}^2(M)| = 4 \cdot 2^2 \cdot 6 = 96$, $|\operatorname{Sym}^2(M)| = 4 \cdot 2 \cdot 6 = 48$, $\bigl|\bigwedge^2 M\bigr| = 2$이다.
:::

:::exercise[대칭, 반대칭, 교대인 쌍선형사상 세기]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이라 하자. $a, b, c, d \in R$에 대하여 $\gamma : R^2 \times R^2 \to R$를
$$
\begin{aligned}
\gamma(x, y) ={} &a\,x_1y_1 + b\,x_1y_2 \\
&+ c\,x_2y_1 + d\,x_2y_2
\end{aligned}
$$
로 정한다.

1. $R^2 \times R^2$에서 $R$로의 쌍선형사상은 모두 이 꼴이고 $a$, $b$, $c$, $d$는 하나로 정해짐을 보여라.
2. $\gamma$가 대칭일 조건, 반대칭일 조건, 교대 사상일 조건을 $a$, $b$, $c$, $d$로 나타내어라.
3. $R = \mathbb{Z}_4$일 때와 $R = \mathbb{Z}_5$일 때 네 종류의 개수를 모두 구하라.
:::

:::solution
**1.** $\gamma$가 쌍선형사상이고 $a = \gamma(e_1, e_1)$, $b = \gamma(e_1, e_2)$, $c = \gamma(e_2, e_1)$, $d = \gamma(e_2, e_2)$이면 $x = x_1e_1 + x_2e_2$, $y = y_1e_1 + y_2e_2$를 넣고 전개하여 위의 식을 얻는다. 거꾸로 위의 식은 쌍선형사상이고 네 점에서의 값이 $a$, $b$, $c$, $d$이므로 네 계수는 하나로 정해진다.

**2.** *대칭.* $\gamma(e_1, e_2) = \gamma(e_2, e_1)$에서 $b = c$이고, $b = c$이면 식에서 $x$와 $y$를 바꾸어도 값이 같다. 조건은 $b = c$이다.

*반대칭.* 모든 $x$, $y$에서 $\gamma(y, x) = -\gamma(x, y)$라는 것이다. $\gamma(x, y) + \gamma(y, x)$는
$$
\begin{aligned}
&2a\,x_1y_1 + 2d\,x_2y_2 \\
&\quad + (b + c)(x_1y_2 + x_2y_1)
\end{aligned}
$$
이다. 이것이 모든 $x$, $y$에서 $0$인 것은, $e_1$, $e_2$를 넣어 보면, 정확히 $2a = 2d = 0$이고 $b + c = 0$일 때이다.

*교대.* 모든 $x$에서 $\gamma(x, x) = a\,x_1^2 + (b + c)x_1x_2 + d\,x_2^2 = 0$이라는 것이다. $x = e_1$, $x = e_2$에서 $a = d = 0$이고, 이어서 $x = e_1 + e_2$에서 $b + c = 0$이다. 거꾸로 $a = d = 0$이고 $b + c = 0$이면 늘 $0$이다.

**3.** *$\mathbb{Z}_4$.* 쌍선형사상은 $4^4 = 256$개이다. 대칭인 것은 $b = c$이므로 $4^3 = 64$개이다. $2a = [0]$인 $a$는 $[0]$, $[2]$의 둘이므로 반대칭인 것은 $2 \cdot 2 \cdot 4 = 16$개이고, 교대 사상은 $b$만 고르면 되므로 $4$개이다. 반대칭이지만 교대 사상이 아닌 것이 $12$개 있다.

*$\mathbb{Z}_5$.* 쌍선형사상은 $5^4 = 625$개, 대칭인 것은 $5^3 = 125$개이다. $2a = [0]$이면 $a = [0]$이므로 반대칭인 것과 교대 사상이 같고 $5$개이다. $2$가 $\mathbb{Z}_5$의 가역원이므로 [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 (6)의 (ii)와 맞는다.
:::

:::exercise[생성원이 셋일 때의 2차 외거듭제곱]
$F$가 체라 하자.

1. $F$-가군 $M$이 원소 $x_1$, $x_2$, $x_3$으로 생성되면, $\bigwedge^2 M$의 모든 원소는 어떤 $u, v \in M$에 대하여 $u \wedge v$로 쓰임을 보여라.
2. $F = \mathbb{Q}$이고 $M = \mathbb{Q}^4$이면 그렇지 않음을 보여라.
:::

:::solution
**1.** [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 (3)의 (ii)에 의해 $\omega \in \bigwedge^2 M$은 $a, b, c \in F$로
$$
\begin{aligned}
\omega ={} &a\,x_2 \wedge x_3 + b\,x_1 \wedge x_3 \\
&+ c\,x_1 \wedge x_2
\end{aligned}
$$
로 쓰인다.

*$c = 0$일 때.* $\omega = (a x_2 + b x_1) \wedge x_3$이다.

*$c \ne 0$일 때.* $c$는 가역원이고
$$
\begin{aligned}
&(cx_1 - ax_3) \wedge (x_2 + c^{-1}b\,x_3) \\
&\ = c\,x_1 \wedge x_2 + b\,x_1 \wedge x_3 - a\,x_3 \wedge x_2 \\
&\ = \omega
\end{aligned}
$$
이다. $x_3 \wedge x_3 = 0$과 $x_3 \wedge x_2 = -x_2 \wedge x_3$을 썼다.

**2.** $\omega = e_1 \wedge e_2 + e_3 \wedge e_4$라 하자. [[exterior-algebra|외대수]]의 (2)의 (i)과 (ii)에 의해 차수가 $2$인 원소의 곱은 순서를 바꾸어도 같고 $e_i \wedge e_i = 0$이므로
$$
\omega \wedge \omega = 2\,e_1 \wedge e_2 \wedge e_3 \wedge e_4
$$
이다. [[exterior-powers-of-sums-and-quotients|직합과 몫의 외거듭제곱]]의 (5)에서 $R = \mathbb{Q}$, $n = 4$이고 네 아이디얼이 모두 $\{0\}$이면, $e_1 \wedge e_2 \wedge e_3 \wedge e_4$를 $1$로 보내는 동형사상 $\bigwedge^4 \mathbb{Q}^4 \to \mathbb{Q}$가 있다($\mathbb{Q}/\{0\}$을 $\mathbb{Q}$로 보았다). 따라서 $\omega \wedge \omega$는 $2 \ne 0$으로 가고 $\omega \wedge \omega \ne 0$이다.

한편 $\omega = u \wedge v$이면
$$
\begin{aligned}
\omega \wedge \omega &= u \wedge v \wedge u \wedge v \\
&= -u \wedge u \wedge v \wedge v = 0
\end{aligned}
$$
이므로 모순이다.
:::

:::exercise[제곱으로 나눈 대칭 거듭제곱]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며 $M$이 $R$-가군이라 하자. $x \in M$인 $xx$ 전체가 생성한 $\operatorname{Sym}^2(M)$의 부분가군을 $S$라 하고, $2$는 $R$의 원소 $1 + 1$이라 하자.

1. $\operatorname{Sym}^2(M)/S \cong \bigwedge^2 M / 2\bigwedge^2 M$임을 보여라.
2. $2$가 $R$의 가역원이면 $S = \operatorname{Sym}^2(M)$임을 보여라.
3. $R = \mathbb{Z}$, $M = \mathbb{Z}_m \oplus \mathbb{Z}_n$($m$, $n$은 자연수)일 때 $S = \operatorname{Sym}^2(M)$일 조건을 구하라.
:::

:::solution
**1.** $W = \bigwedge^2 M$으로 쓰자.

*왼쪽에서 오른쪽으로.* $(x, y)$를 $x \wedge y + 2W$로 보내는 함수 $M^2 \to W/2W$는 쌍선형사상이고, $x \wedge y - y \wedge x = 2(x \wedge y) \in 2W$이므로 대칭이다. [[symmetric-algebra-of-a-module|대칭 거듭제곱과 대칭 대수]]의 (1)의 (iii)에 의해 $xy$를 $x \wedge y + 2W$로 보내는 $R$-준동형 $\operatorname{Sym}^2(M) \to W/2W$가 있다. 이것은 $xx$를 $x \wedge x + 2W = 0$으로 보내므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (1)에 의해 $R$-준동형 $f : \operatorname{Sym}^2(M)/S \to W/2W$를 유도한다.

*오른쪽에서 왼쪽으로.* $(x, y)$를 $xy + S$로 보내는 함수 $M^2 \to \operatorname{Sym}^2(M)/S$는 쌍선형사상이고 $x = y$이면 값이 $0$이므로 교대 사상이다. [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 (2)의 (ii)에 의해 $x \wedge y$를 $xy + S$로 보내는 $R$-준동형 $W \to \operatorname{Sym}^2(M)/S$가 있다. $xy = yx$이므로
$$
\begin{aligned}
2xy &= (x + y)(x + y) \\
&\quad - xx - yy \in S
\end{aligned}
$$
이다. 따라서 이 준동형은 $2W$의 원소를 $0$으로 보내고, $R$-준동형 $g : W/2W \to \operatorname{Sym}^2(M)/S$를 유도한다.

$g \circ f$는 $xy + S$를 그대로 두고, $f \circ g$는 $x \wedge y + 2W$를 그대로 둔다. 이런 원소들이 두 가군을 생성하므로 두 합성은 항등함수이고 $f$는 동형사상이다.

**2.** $2$가 가역원이면 $2W = W$이다. 1에 의해 $\operatorname{Sym}^2(M)/S$는 영가군이고 $S = \operatorname{Sym}^2(M)$이다.

**3.** $d = \gcd(m, n)$이면 [[exterior-powers-of-sums-and-quotients|직합과 몫의 외거듭제곱]]의 (5)에 의해 $W \cong \mathbb{Z}_d$이고, $W/2W \cong \mathbb{Z}_{\gcd(2, d)}$이다([[tensor-product-with-a-quotient-ring|R/I와의 텐서곱]]의 (2)와 (5)). 따라서 $S = \operatorname{Sym}^2(M)$인 것은 정확히 $d$가 홀수일 때, 곧 $m$과 $n$ 가운데 적어도 하나가 홀수일 때이다. $m$과 $n$이 모두 짝수이면 몫의 원소는 $2$개이다.
:::

:::exercise[준동형 하나로 차수를 낮추기]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며, $M$이 $R$-가군이고 $f : M \to R$가 $R$-준동형이라 하자.

1. 모든 $x, y, z \in M$에서
   $$
   \begin{aligned}
   d_2(x \wedge y) &= f(x)y - f(y)x, \\
   d_3(x \wedge y \wedge z) &= f(x)\,y \wedge z \\
   &\quad - f(y)\,x \wedge z \\
   &\quad + f(z)\,x \wedge y
   \end{aligned}
   $$
   인 $R$-준동형 $d_2 : \bigwedge^2 M \to M$과 $d_3 : \bigwedge^3 M \to \bigwedge^2 M$이 하나씩 있음을 보여라.
2. $f \circ d_2$와 $d_2 \circ d_3$이 영 준동형임을 보여라.
3. $u, x \in M$과 $\omega \in \bigwedge^2 M$에 대하여 다음을 보여라.
   $$
   \begin{aligned}
   d_2(u \wedge x) &= f(u)x - f(x)u, \\
   d_3(u \wedge \omega) &= f(u)\,\omega \\
   &\quad - u \wedge d_2(\omega)
   \end{aligned}
   $$
4. $f$가 전사이면
   $$
   \begin{aligned}
   \textstyle\bigwedge^3 M &\xrightarrow{d_3} \textstyle\bigwedge^2 M \xrightarrow{d_2} M \\
   &\xrightarrow{f} R \to 0
   \end{aligned}
   $$
   이 완전함을 보여라.
:::

:::solution
**1.** 오른쪽 식은 각각 $(x, y)$의 $2$자리 선형사상과 $(x, y, z)$의 $3$자리 선형사상이다. [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 (1)의 (i)에 의해 이웃한 두 자리가 같을 때 값이 $0$인지만 보면 교대 사상임을 안다. 첫 식에서 $x = y$이면 $f(x)x - f(x)x = 0$이다. 둘째 식에서 $x = y$이면 처음 두 항이 지워지고 셋째 항은 $f(z)\,x \wedge x = 0$이다. $y = z$이면 첫 항은 $f(x)\,y \wedge y = 0$이고 나머지 두 항이 지워진다. 그 항목의 (2)의 (ii)에 의해 $d_2$와 $d_3$이 하나씩 있다.

**2.** 생성원에서 확인하면 된다. $f(d_2(x \wedge y)) = f(x)f(y) - f(y)f(x) = 0$이다. 또
$$
\begin{aligned}
&d_2(d_3(x \wedge y \wedge z)) \\
&\ = f(x)\bigl(f(y)z - f(z)y\bigr) \\
&\quad - f(y)\bigl(f(x)z - f(z)x\bigr) \\
&\quad + f(z)\bigl(f(x)y - f(y)x\bigr) = 0
\end{aligned}
$$
이다.

**3.** 첫 식은 $d_2$의 정의이다. 둘째 식의 양쪽은 $\omega$에 대해 $R$-준동형이므로 $\omega = y \wedge z$에서 확인하면 된다.
$$
\begin{aligned}
&d_3(u \wedge y \wedge z) \\
&\ = f(u)\,y \wedge z \\
&\quad - u \wedge \bigl(f(y)z - f(z)y\bigr) \\
&\ = f(u)\,y \wedge z - u \wedge d_2(y \wedge z)
\end{aligned}
$$

**4.** $f$가 전사이므로 $R$에서 완전하고, $f(u) = 1$인 $u \in M$이 있다. 2에 의해 $\operatorname{Ran} d_2 \subseteq \operatorname{Ker} f$이고 $\operatorname{Ran} d_3 \subseteq \operatorname{Ker} d_2$이다. $x \in \operatorname{Ker} f$이면 3의 첫 식에서 $x = d_2(u \wedge x)$이다. $\omega \in \operatorname{Ker} d_2$이면 3의 둘째 식에서 $\omega = d_3(u \wedge \omega)$이다. 따라서 $M$과 $\bigwedge^2 M$에서도 완전하다.

$f$가 전사가 아니어도 같은 두 식에서, $x \in \operatorname{Ker} f$와 $u \in M$이면 $f(u)x \in \operatorname{Ran} d_2$이고 $\omega \in \operatorname{Ker} d_2$이면 $f(u)\,\omega \in \operatorname{Ran} d_3$이다.
:::

:::exercise[사영 아이디얼 둘의 직합]
$D$가 정역이고 이 문제의 아이디얼은 모두 $\{0\}$이 아니라고 하자.

1. $I$가 $D$의 아이디얼이고 사영 가군이면 $\bigwedge^2 I$는 영가군임을 보여라.
2. $I_1$, $I_2$, $J_1$, $J_2$가 $D$의 아이디얼이고 사영 가군이며 $I_1 \oplus I_2 \cong J_1 \oplus J_2$이면 $I_1I_2 \cong J_1J_2$임을 보여라.
3. $D = \mathcal{O}_{-5}$이고 $P$가 $2$와 $1 + \sqrt{-5}$로 생성한 아이디얼이면, $P \oplus P$와 $P \oplus D$는 동형이 아님을 보여라.
:::

:::solution
**1.** $0$이 아닌 $c \in I$를 하나 잡자. $a, b \in I$이면 $\bigwedge^2 I$에서
$$
\begin{aligned}
c^2(a \wedge b) &= (ca) \wedge (cb) \\
&= ab\,(c \wedge c) = 0
\end{aligned}
$$
이다. 가운데 등호에서 $ca$는 $I$의 원소 $c$의 $a$배, $cb$는 $c$의 $b$배로 읽었다.

[[exterior-powers-of-sums-and-quotients|직합과 몫의 외거듭제곱]]의 (3)에 의해 $\bigwedge^2 I$는 사영 가군이므로 [[flat-module|평탄 가군]]의 (3)에 의해 평탄하고, (8)의 (iii)에 의해 $0$이 아닌 $c^2$을 곱해 $0$이 되는 원소는 $0$뿐이다. 따라서 $a \wedge b = 0$이다. 이런 원소가 $\bigwedge^2 I$를 생성하므로 $\bigwedge^2 I$는 영가군이다.

**2.** $l \ge 3$이면 $x_1 \wedge \cdots \wedge x_l = (x_1 \wedge x_2) \wedge (x_3 \wedge \cdots \wedge x_l)$이므로, 1에 의해 $l \ge 2$인 모든 $l$에서 $\bigwedge^l I_2$는 영가군이다. 직합과 몫의 외거듭제곱의 (2)의 (iii)을 $k = 2$에 쓰면
$$
\begin{aligned}
\textstyle\bigwedge^2(I_1 \oplus I_2) &\cong \textstyle\bigwedge^2 I_1 \oplus (I_1 \otimes_D I_2) \\
&\cong I_1 \otimes_D I_2
\end{aligned}
$$
이다. $I_2$는 평탄하므로 평탄 가군의 (8)의 (i)에 의해 $I_1 \otimes_D I_2 \cong I_1I_2$이다. $J_1$, $J_2$에서도 같다. [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 (4)의 (i)에 의해 동형인 가군의 외거듭제곱은 동형이므로 $I_1I_2 \cong J_1J_2$이다.

**3.** $\mathcal{O}_{-5}$는 정역이다. [[class-group-of-q-sqrt-minus-5|√−5 를 붙인 정수환의 류군]]의 (4)에 의해 $PP$는 주 아이디얼이다. 따라서 $P$는 가역 아이디얼이고, [[projective-ideals|정역의 사영 아이디얼과 가역 아이디얼]]의 (1)에 의해 사영 가군이다. $D$도 사영 가군이다.

$P \oplus P \cong P \oplus D$라 하면 2에 의해 $PP \cong PD = P$이다. $PP$는 $\{0\}$이 아닌 주 아이디얼이므로 정역의 사영 아이디얼과 가역 아이디얼의 (2)에 의해 $PP \cong D$이다. 그러면 $P \cong D$는 자유 가군이고, 같은 (2)에 의해 $P$는 주 아이디얼이다. 그러나 류군 항목의 (3)에 의해 $[P] \ne [\mathcal{O}_{-5}]$이고, [[ideal-class-group|아이디얼 류군]]의 (2)에 의해 $P$는 주 아이디얼이 아니다. 모순이다.
:::

:::exercise[외대수의 가역원]
$R$가 단위원을 갖는 가환환이고 $1 \ne 0$이며 $M$이 유한생성 $R$-가군이라 하자. $\omega \in \bigwedge M$의 $0$차 성분을 $\omega_0 \in R$로 쓴다.

1. $\omega$가 $\bigwedge M$에서 역원을 갖는 것은 정확히 $\omega_0$이 $R$의 가역원일 때임을 보여라.
2. $\bigwedge(\mathbb{Z}^3)$에서 $1 + e_3 + e_1 \wedge e_2$의 역원을 구하라. 여기서 $\iota_k$는 적지 않았다.
3. 외대수를 텐서 대수로 바꾸면 1이 거짓임을 $\mathsf{T}(\mathbb{Z})$에서 보여라.
:::

:::solution
**1.** [[exterior-algebra|외대수]]의 (1)의 (ii)의 곱셈에서 $k$차 원소와 $l$차 원소의 곱은 $k + l$차 원소이다. 따라서 $(\omega\eta)_0 = \omega_0\eta_0$이다. $\omega\eta = 1$이면 $\omega_0\eta_0 = 1$이므로 $\omega_0$은 가역원이다.

거꾸로 $\omega_0 = r$가 가역원이라 하자. $\nu = r^{-1}\omega - 1$로 두면 $\nu_0 = 0$이고 $\omega = r(1 + \nu)$이다. $M$이 원소 $n$개로 생성된다고 하자. $\nu^{n+1}$의 성분은 차수가 $n + 1$ 이상인 것뿐이고, [[exterior-power-of-a-module|교대 사상과 외거듭제곱]]의 (3)의 (ii)에 의해 $k > n$이면 $\bigwedge^k M$은 영가군이므로 $\nu^{n+1} = 0$이다. $\eta = \sum_{i=0}^{n} (-1)^i\nu^i$로 두면
$$
\begin{aligned}
(1 + \nu)\eta &= 1 - (-1)^{n+1}\nu^{n+1} \\
&= 1
\end{aligned}
$$
이고, $\eta$는 $\nu$의 거듭제곱의 결합이어서 $1 + \nu$와 곱하는 순서를 바꾸어도 되므로 $\eta(1 + \nu) = 1$이다. 따라서 $r^{-1}\eta$가 $\omega$의 역원이다.

**2.** $\nu = e_3 + e_1 \wedge e_2$이다. $e_3 \wedge e_3 = 0$이고 $(e_1 \wedge e_2) \wedge (e_1 \wedge e_2) = 0$이며, 외대수의 (2)의 (i)에 의해 $e_3 \wedge (e_1 \wedge e_2) = (e_1 \wedge e_2) \wedge e_3$이다. 따라서
$$
\nu^2 = 2\,e_1 \wedge e_2 \wedge e_3
$$
이고, $\nu^3$은 $4$차 이상의 성분만 가지므로 $0$이다. 역원은
$$
\begin{aligned}
1 - \nu + \nu^2 ={} &1 - e_3 - e_1 \wedge e_2 \\
&+ 2\,e_1 \wedge e_2 \wedge e_3
\end{aligned}
$$
이다.

**3.** [[tensor-algebra|텐서 대수]]의 (6)의 (ii)에 의해 $\mathbb{Z}$-대수로 $\mathsf{T}(\mathbb{Z}) \cong \mathbb{Z}[X_1]$이고, $\iota_1(1)$은 $X_1$로 간다. $1 + \iota_1(1)$의 $0$차 성분 $1$은 가역원이지만 이 원소는 역원을 갖지 않는다. $(1 + X_1)g = 1$이라 하면 $g \ne 0$이다. $g$의 차수를 $N \ge 0$, 최고차계수를 $c \ne 0$이라 하면 $(1 + X_1)g$의 $N + 1$차 계수는 $c$이다. $N + 1 \ge 1$이고 $c \ne 0$이므로 $(1 + X_1)g \ne 1$이다. 1의 증명에서 쓴 것 가운데 $\mathsf{T}(\mathbb{Z})$에서 거짓인 것은 차수가 큰 성분이 모두 영가군이라는 사실이다.
:::
