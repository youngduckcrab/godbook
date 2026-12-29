---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "The spectrum of a ring 절, lemma-standard-open(태그 00E4), algebra.tex:3213–3226 — 문제 'R_f에서 가역이 되는 원소'와 가까운 발상(R_f 의 소 아이디얼을 f 를 품지 않는 R 의 소 아이디얼로 읽는다. 이 문제는 소 아이디얼 대신 근기로 같은 정보를 적는다)"
  - ref: stacks-project-algebra
    loc: "Glueing properties 절, lemma-cover(태그 00EO), algebra.tex:4140–4224 와 Glueing functions 절, lemma-cover-module(태그 00EK), algebra.tex:4313–4327 — 문제 '분모 몇 개로 나누어 보는 0'의 2와 3은 이 보조정리들의 일부(f_1, …, f_n 이 환 전체를 생성하면 M → M_{f_1} ⊕ ⋯ ⊕ M_{f_n} 이 단사이다)와 같은 내용이다"
added: 2026-12-29
---

:::exercise[90을 법으로 하는 정수에서 6을 분모로]
$R = \mathbb{Z}_{90}$, $f = [6]$이라 하자.

1. $f$의 거듭제곱을 모두 구하고, $R_f$가 뜻을 가짐을 확인하여라.
2. $\frac{a}{1} = 0$인 $a \in R$를 모두 구하여라.
3. $R_f \cong \mathbb{Z}_5$임을 보이고, 이 동형사상에서 $\frac{[7]}{[6]}$과 $\frac{[20]}{[36]}$이 가는 원소를 구하여라.
:::

:::solution
**1.** $[6]^2 = [36]$이고 $[6]^3 = [216] = [36]$이다($216 = 2 \cdot 90 + 36$). 따라서 $n \ge 2$이면 $f^n = [36]$이고, 거듭제곱의 집합은 $S = \{[1], [6], [36]\}$이다. $[0] \notin S$이므로 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (7)의 (ii)에 의해 $R_f$가 있다.

**2.** 같은 항목의 (3)의 (ii)에 의해 $\frac{a}{1} = 0$인 것은 정확히 $ua = [0]$인 $u \in S$가 있을 때이다. $a = [k]$라 하자. $[k] = [0]$이나 $[6k] = [0]$이면 $[36k] = [0]$이므로 $u = [36]$만 보면 된다. $90 \mid 36k$인 것은 정확히 $5 \mid 2k$일 때, 곧 $5 \mid k$일 때이다. 답은 $k$가 $5$의 배수인 $[k]$, 모두 $18$개이다.

**3.** $5 \mid 90$이므로 $[k] \in \mathbb{Z}_{90}$을 $[k] \in \mathbb{Z}_5$로 보내는 함수 $\theta : R \to \mathbb{Z}_5$는 $1$을 $1$로 보내는 환 준동형이고 전사이다. $\theta([6]) = [1]$이므로 $S$의 원소는 모두 가역원으로 간다. $\mathbb{Z}_5$의 모든 원소는 $\theta(a) = \theta(a)\theta([1])^{-1}$ 꼴이고, $\theta(a) = [0]$이면 2에 의해 $[36]a = [0]$이다. [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)에 의해 $\frac{a}{s}$를 $\theta(a)\theta(s)^{-1}$로 보내는 함수 $R_f \to \mathbb{Z}_5$는 환 동형사상이다.

$\theta([6]) = \theta([36]) = [1]$이므로 $\frac{[7]}{[6]}$은 $[7] = [2]$로, $\frac{[20]}{[36]}$은 $[20] = [0]$으로 간다. 뒤의 것은 2에서도 보인다.
:::

:::exercise[R_f에서 가역이 되는 원소]
$R$이 단위원을 갖는 가환환이고 $f \in R$이며, $0$ 이상인 모든 정수 $n$에서 $f^n \ne 0$이라 하자. $g \in R$이다.

1. $\frac{g}{1}$이 $R_f$의 가역원인 것은 정확히 $f \in \operatorname{rad}(gR)$일 때임을 보여라.
2. $\operatorname{rad}(fR) = \operatorname{rad}(gR)$이면 모든 $n$에서 $g^n \ne 0$이고 $R_g \cong R_f$임을 보여라.
3. $\mathbb{Z}$에서 $12$의 거듭제곱만 분모로 허락한 분수환, $18$의 거듭제곱만 허락한 것, $10$의 거듭제곱만 허락한 것 가운데 서로 동형인 것을 모두 찾아라.
:::

:::solution
**1.** [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (4)의 (iii)에 의해 $\frac{g}{1}$이 가역원인 것은 정확히 $cg = f^n$인 $c \in R$과 $n \ge 0$이 있을 때이다. $n \ge 1$이면 이것은 $f^n \in gR$이라는 말이다. $n = 0$이면 $cg = 1$이므로 $f = fcg \in gR$이고, 역시 $f \in \operatorname{rad}(gR)$이다. 거꾸로 $f \in \operatorname{rad}(gR)$이면 $f^n = cg$인 $n \ge 1$과 $c$가 있다.

**2.** $g^m = 0$인 자연수 $m$이 있다고 하자. $f \in \operatorname{rad}(fR) = \operatorname{rad}(gR)$이므로 $f^n = cg$인 $n \ge 1$과 $c$가 있고 $f^{nm} = c^mg^m = 0$이 되어 가정과 모순이다. $g^0 = 1 \ne 0$이므로 모든 $n \ge 0$에서 $g^n \ne 0$이다.

$\theta : R \to R_f$를 $\theta(a) = \frac{a}{1}$로 두고, $\theta$에 [[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)을 $S = \{g^n : n \ge 0\}$으로 쓰자. 조건은 셋이다.

- $f \in \operatorname{rad}(gR)$이므로 1에 의해 $\theta(g)$는 가역원이고, 모든 $\theta(g^n)$도 그렇다.
- $g \in \operatorname{rad}(gR) = \operatorname{rad}(fR)$이므로 $g^l = df$인 $l \ge 1$과 $d \in R$이 있다. $R_f$의 원소 $\frac{a}{f^n}$에 대하여 $g^{ln} = d^nf^n$이므로
  $$
  \frac{a}{f^n} \cdot \frac{g^{ln}}{1} = \frac{ad^nf^n}{f^n} = \frac{ad^n}{1}
  $$
  이고, 따라서 $\frac{a}{f^n} = \theta(ad^n)\,\theta(g^{ln})^{-1}$이다.
- $\theta(a) = 0$이면 $f^na = 0$인 $n \ge 0$이 있고 $g^{ln}a = d^nf^na = 0$이다.

그러므로 $R_g \cong R_f$이다.

**3.** $12^n$과 $18^n$은 $0$이 아니다. $\operatorname{rad}(12\mathbb{Z}) = \operatorname{rad}(18\mathbb{Z}) = 6\mathbb{Z}$이다. $6^2 = 36$은 $12$와 $18$의 배수이고, $12$나 $18$의 배수의 근기에 드는 정수는 $2$와 $3$으로 나누어떨어지기 때문이다. 2에 의해 $12$와 $18$의 분수환은 서로 동형이다.

$10$의 분수환 $A$는 $12$의 분수환 $C$와 동형이 아니다. $C$에서 $\frac{3}{1} \cdot \frac{4}{12} = 1$이므로 $\frac{3}{1}$은 가역원이다. 환 동형사상 $C \to A$가 있으면 $\frac{1}{1}$을 $\frac{1}{1}$로 보내므로 $\frac{3}{1} = \frac{1}{1} + \frac{1}{1} + \frac{1}{1}$을 $\frac{3}{1}$으로 보내고, $\frac{3}{1}$은 $A$에서도 가역원이어야 한다. 1에 의해 $10 \in \operatorname{rad}(3\mathbb{Z})$, 곧 $3$이 $10$의 어떤 거듭제곱을 나누어야 하는데 $3$은 소수이고 $10$을 나누지 않으므로 그럴 수 없다. $18$의 분수환도 $C$와 동형이므로 $A$와 동형이 아니다.
:::

:::exercise[국소환의 몫, 직곱, 부분환]
1. $(R, \mathfrak{m})$이 국소환이고 $I$가 $R$의 진아이디얼이면 $R/I$도 국소환이고 그 극대 아이디얼은 $\{a + I : a \in \mathfrak{m}\}$임을 보여라.
2. $R_1$, $R_2$가 단위원을 갖는 가환환이면 직곱 $R_1 \times R_2$는 국소환이 아님을 보여라.
3. $(R, \mathfrak{m})$이 국소환이고 $A$가 $1 \in A$인 $R$의 부분환이며, $R$에서 가역원인 $A$의 원소의 역원이 모두 $A$에 속한다고 하자. $A$가 국소환이고 그 극대 아이디얼은 $\mathfrak{m} \cap A$임을 보여라. 역원에 관한 가정을 빼면 거짓임도 보여라.
:::

:::solution
[[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (1)의 판정을 쓴다.

**1.** $I$가 진아이디얼이므로 $R/I$는 단위원을 갖는 가환환이다. $\mathfrak{n} = \{a + I : a \in \mathfrak{m}\}$으로 두자. $\mathfrak{n}$은 $R/I$의 아이디얼이다. 국소환의 (2)에 의해 $I \subseteq \mathfrak{m}$이므로 $1 + I \in \mathfrak{n}$이면 $1 \in \mathfrak{m}$이 되어 모순이고, 따라서 $\mathfrak{n}$은 진아이디얼이다. $a + I \notin \mathfrak{n}$이면 $a \notin \mathfrak{m}$이므로 $a$는 $R$의 가역원이고 $(a + I)(a^{-1} + I) = 1 + I$이다. 판정의 (라)에 의해 $R/I$는 국소환이고 가역원이 아닌 원소 전체가 $\mathfrak{n}$이다.

**2.** $(1, 0)$과 $(0, 1)$은 [[direct-product-of-rings|환의 직곱]]의 (6)에 의해 가역원이 아니다($0$은 가역원이 아니다). 그 합은 단위원 $(1, 1)$이므로 판정의 (나)가 깨진다.

**3.** $a \in A$라 하자. $a$가 $A$의 가역원이면 $R$의 가역원이다. 거꾸로 $a$가 $R$의 가역원이면 가정에 의해 $a^{-1} \in A$이므로 $A$의 가역원이다. 따라서 $A$의 가역원이 아닌 원소 전체는 $\mathfrak{m} \cap A$이고, 이것은 $A$의 아이디얼이다. 정의에 의해 $A$는 국소환이다.

가정을 뺀 예로 $R = \mathbb{R}$, $A = \mathbb{Z}$를 보자. 체 $\mathbb{R}$은 국소환이지만(국소환의 (7)의 (i)) $\mathbb{Z}$는 국소환이 아니다(같은 항목의 (7)의 (v)). $2$는 $\mathbb{R}$에서 가역원이고 그 역원은 $\mathbb{Z}$에 없다.
:::

:::exercise[3에서의 분수환 위의 한 부분가군]
$P = 3\mathbb{Z}$, $R = \mathbb{Z}_P$, $\mathfrak{m} = PR$이라 하고, 정수 $n$에 대하여 $R$의 원소 $\frac{n}{1}$을 그냥 $n$으로 쓰자. $R^2$의 부분가군
$$
\begin{aligned}
&M = \operatorname{span}_R(y_1, y_2, y_3), \\
&y_1 = (1, 5), \quad y_2 = (4, 2), \\
&y_3 = (3, 6)
\end{aligned}
$$
을 생각한다.

1. $x_1 = (1, 5)$와 $x_2 = (0, 9)$가 $M$을 생성하고, $r_1x_1 + r_2x_2 = 0$이면 $r_1 = r_2 = 0$임을 보여라.
2. $M$의 최소 생성계의 길이를 구하고, $y_1$, $y_2$, $y_3$ 가운데 둘을 골라 최소 생성계를 만드는 방법을 모두 구하여라.
3. 포함 함수 $M \to R^2$은 단사이다. $x + \mathfrak{m}M$을 $x + \mathfrak{m}R^2$으로 보내는 준동형 $M/\mathfrak{m}M \to R^2/\mathfrak{m}R^2$도 단사인가?
:::

:::solution
**1.** $y_1 = x_1$이고
$$
\begin{aligned}
y_2 &= (4, 20) - (0, 18) = 4x_1 - 2x_2, \\
y_3 &= (3, 15) - (0, 9) = 3x_1 - x_2
\end{aligned}
$$
이므로 $M \subseteq \operatorname{span}_R(x_1, x_2)$이다. $x_1 = y_1$이고 $x_2 = 3y_1 - y_3$이므로 거꾸로도 포함된다. $r_1x_1 + r_2x_2 = (r_1,\ 5r_1 + 9r_2) = (0, 0)$이면 $r_1 = 0$이고 $9r_2 = 0$이다. $R$은 정역이고([[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (6)) $9 \ne 0$이므로 $r_2 = 0$이다.

**2.** [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (4)와 (7)의 (ii)에 의해 $(R, \mathfrak{m})$은 국소환이고 잉여체 $k = R/\mathfrak{m}$은 $\mathbb{Z}_3$과 동형이다. $M/\mathfrak{m}M$은 $\bar{x}_1$, $\bar{x}_2$로 생성된다. $r_1x_1 + r_2x_2 \in \mathfrak{m}M$이면 [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (ii)에 의해 그 원소는 $c_1x_1 + c_2x_2$($c_1, c_2 \in \mathfrak{m}$)이고, 1에 의해 $r_1 = c_1$, $r_2 = c_2$는 $\mathfrak{m}$에 속한다. 따라서 $\bar{x}_1$, $\bar{x}_2$는 $M/\mathfrak{m}M$의 $k$ 위의 기저이고, [[minimal-generators-over-a-local-ring|국소환 위의 최소 생성계]]의 (3)에 의해 최소 생성계의 길이는 $2$이다.

이 기저에 관한 $\bar{y}_1$, $\bar{y}_2$, $\bar{y}_3$의 좌표는 $k$를 $\mathbb{Z}_3$으로 읽으면
$$
([1], [0]), \quad ([1], [1]), \quad ([0], [2])
$$
이다($4 \equiv 1$, $-2 \equiv 1$, $-1 \equiv 2 \pmod 3$). 어느 둘도 한쪽이 다른 쪽의 상수배가 아니므로 일차독립이고, $M/\mathfrak{m}M$이 2차원이므로 기저이다([[basis-extension-over-a-field|기저로 늘리기와 줄이기]]의 (3)). 국소환 위의 최소 생성계의 (3)의 (iii)에 의해 세 쌍 $\{y_1, y_2\}$, $\{y_1, y_3\}$, $\{y_2, y_3\}$이 모두 최소 생성계이다.

**3.** 단사가 아니다. $\bar{x}_2 \ne 0$이지만 $x_2 = (0, 9) = 9(0, 1) \in \mathfrak{m}R^2$이므로 $\bar{x}_2$는 $0$으로 간다. 부분가군이라는 관계는 $\mathfrak{m}$으로 나누면 지켜지지 않을 수 있다.
:::

:::exercise[잉여체로 내린 준동형]
$(R, \mathfrak{m})$이 국소환이고 $\varphi : M \to N$이 $R$-준동형이라 하자.

1. 모든 $x \in M$에서 $\overline{\varphi}(x + \mathfrak{m}M) = \varphi(x) + \mathfrak{m}N$인 준동형 $\overline{\varphi} : M/\mathfrak{m}M \to N/\mathfrak{m}N$이 정확히 하나 있음을 보여라.
2. $N$이 유한생성이면, $\varphi$가 전사인 것은 정확히 $\overline{\varphi}$가 전사일 때임을 보여라.
3. $F$가 체이고 $P = XF[X]$, $R = F[X]_P$, $t = \frac{X}{1}$이라 하자. $\varphi$는 단사이고 $\overline{\varphi}$는 단사가 아닌 예와, $\overline{\varphi}$는 단사이고 $\varphi$는 단사가 아닌 예를 유한생성 $R$-가군 사이에서 들어라.
4. 2에서 $N$이 유한생성이라는 가정을 뺄 수 없음을 3의 $R$ 위에서 보여라.
:::

:::solution
**1.** [[monic-relation-of-an-endomorphism|자기준동형의 모닉 관계식]]의 (1)의 (iii)과 (iv)에 의해 $\varphi(\mathfrak{m}M) = \mathfrak{m}\varphi(M) \subseteq \mathfrak{m}N$이므로 [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (4)의 (i)을 쓰면 된다.

**2.** $\varphi$가 전사이면 $\overline{\varphi}$도 전사이다(같은 (4)의 (i)). 거꾸로 $\overline{\varphi}$가 전사라 하자. $y \in N$이면 $y + \mathfrak{m}N = \varphi(x) + \mathfrak{m}N$인 $x \in M$이 있으므로 $y \in \varphi(M) + \mathfrak{m}N$이다. 따라서 $N = \varphi(M) + \mathfrak{m}N$이고, [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (5)에 의해 $N = \varphi(M)$이다.

**3.** 국소환의 (4)에 의해 $(R, \mathfrak{m})$은 $\mathfrak{m} = PR = tR$인 국소환이다. $R$은 정역이고 $t \ne 0$이다.

- $\varphi : R \to R$을 $\varphi(r) = tr$로 두면 정역에서 $t \ne 0$을 곱하므로 단사이다. $M = R$이면 $\mathfrak{m}M = \mathfrak{m}$이고 $\overline{\varphi}(1 + \mathfrak{m}) = t + \mathfrak{m} = \mathfrak{m}$이므로 $\overline{\varphi}$는 영 준동형이다. $R/\mathfrak{m} \ne \{0\}$이므로 단사가 아니다.
- $\varphi : R \to N = R/\mathfrak{m}^2$을 표준 준동형으로 두자. $\varphi(r) \in \mathfrak{m}N$인 것은 정확히 $r \in \mathfrak{m} + \mathfrak{m}^2 = \mathfrak{m}$일 때이므로 $\overline{\varphi}$는 단사이다. 그러나 $\varphi(t^2) = 0$이고 $t^2 \ne 0$이므로 $\varphi$는 단사가 아니다.

**4.** $R$의 분수체 $N = \operatorname{Frac} R$을 $R$-가군으로 보고 $M = \{0\}$, $\varphi$를 영 준동형이라 하자. $t \ne 0$이므로 $y \in N$마다 $y = t \cdot (\iota_R(t)^{-1}y) \in \mathfrak{m}N$이고, 따라서 $N/\mathfrak{m}N = \{0\}$이어서 $\overline{\varphi}$는 전사이다. 그러나 $N \ne \{0\}$이므로 $\varphi$는 전사가 아니다.
:::

:::exercise[분모가 이미 가역원인 몫환]
$R$이 단위원을 갖는 가환환이고 $S$가 $0 \notin S$인 곱셈에 닫힌 집합이며, $I$가 $R$의 진아이디얼이라 하자. 모든 $s \in S$에서 $s + I$가 $R/I$의 가역원이라 하자.

1. $I \cap S = \emptyset$이고, $a + I$를 $\frac{a}{1} + S^{-1}I$로 보내는 함수 $R/I \to S^{-1}R/S^{-1}I$가 환 동형사상임을 보여라.
2. $\mathfrak{n}$이 $R$의 극대 아이디얼이고 $n$이 자연수이면 $R/\mathfrak{n}^n \cong R_{\mathfrak{n}}/(\mathfrak{n}R_{\mathfrak{n}})^n$임을 보여라.
3. $S$가 $10$과 서로소인 정수 전체이고 $I = 100\mathbb{Z}$일 때, $0 \le c \le 99$이고 $\frac{7}{3} + S^{-1}I = \frac{c}{1} + S^{-1}I$인 정수 $c$를 모두 구하여라.
:::

:::solution
**1.** $s \in I \cap S$이면 $s + I$는 $R/I$의 $0$이고 가역원이 아니므로 가정에 어긋난다. 따라서 $I \cap S = \emptyset$이다. $\overline{S} = \{s + I : s \in S\}$라 하자. [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (5)를 환 $R/I$와 $\overline{S} \subseteq (R/I)^{\times}$에 쓰면 $a + I$를 $\frac{a + I}{1 + I}$로 보내는 함수 $R/I \to \overline{S}^{-1}(R/I)$는 환 동형사상이다. [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (4)의 동형사상은 $\frac{a + I}{1 + I}$를 $\frac{a}{1} + S^{-1}I$로 보낸다. 둘을 합성하면 된다.

**2.** $S = R - \mathfrak{n}$, $I = \mathfrak{n}^n$으로 두자. [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (6)에 의해 $R/\mathfrak{n}^n$은 국소환이고 그 가역원이 아닌 원소는 $a \in \mathfrak{n}$에 대한 $a + \mathfrak{n}^n$이다. $s \in S$이고 $s + \mathfrak{n}^n = a + \mathfrak{n}^n$인 $a \in \mathfrak{n}$이 있다면 $s \in a + \mathfrak{n}^n \subseteq \mathfrak{n}$이 되어 모순이므로 $s + \mathfrak{n}^n$은 가역원이다. 1에 의해 $R/\mathfrak{n}^n \cong R_{\mathfrak{n}}/\mathfrak{n}^nR_{\mathfrak{n}}$이고, 분수환의 아이디얼과 소 아이디얼의 (5)에 의해 $\mathfrak{n}^nR_{\mathfrak{n}} = (\mathfrak{n}R_{\mathfrak{n}})^n$이다.

**3.** $s$가 $10$과 서로소이면 $100$과도 서로소이므로 $s + 100\mathbb{Z}$는 가역원이고 1을 쓸 수 있다. $3 \cdot 67 = 201$이므로 $\mathbb{Z}_{100}$에서 $[3]^{-1} = [67]$이고 $[7][67] = [469] = [69]$이다. $c = 69$이면
$$
\frac{7}{3} - \frac{69}{1} = \frac{7 - 207}{3} = \frac{-200}{3}
$$
이고 $-200 \in 100\mathbb{Z}$이므로 두 잉여류는 같다. 1의 함수가 단사이므로 이런 $c$는 법 $100$으로 하나뿐이다. 답은 $c = 69$ 하나이다.
:::

:::exercise[분모 몇 개로 나누어 보는 0]
$R$이 단위원을 갖는 가환환이고 $f_1, \dots, f_n \in R$이 $f_1R + \cdots + f_nR = R$을 만족하며, 어느 $f_i$의 거듭제곱도 $0$이 아니라 하자. $M$, $M'$은 $R$-가군이다. $R$이 극대 조건을 갖는다고 가정하지 않는다.

1. $m_1, \dots, m_n$이 자연수이면 $f_1^{m_1}R + \cdots + f_n^{m_n}R = R$임을 보여라.
2. $x \in M$이고 모든 $i$에서 $M_{f_i}$의 원소 $\frac{x}{1}$이 $0$이면 $x = 0_M$임을 보여라.
3. $\varphi : M \to M'$이 $R$-준동형이고, 모든 $i$에서 $\varphi$가 정하는 준동형 $M_{f_i} \to M'_{f_i}$가 단사이면 $\varphi$도 단사임을 보여라.
4. $R = \mathbb{Z}$, $f_1 = 6$, $f_2 = 35$이면 위의 가정이 성립함을 보여라. $f_1 = 6$ 하나만 보면 2가 거짓이 되는 $M$과 $x$를 들어라.
:::

:::solution
**1.** 왼쪽의 아이디얼을 $J$라 하자. $f_i^{m_i} \in J$이므로 모든 $i$에서 $f_i \in \operatorname{rad} J$이고, $\operatorname{rad} J$는 아이디얼이므로 $R = f_1R + \cdots + f_nR \subseteq \operatorname{rad} J$이다. [[radical-of-an-ideal|아이디얼의 근기]]의 (2)에 의해 $J = R$이다.

**2.** [[module-of-fractions|분수가군]]의 (1)의 (ii)에 의해 $i$마다 $f_i^{m_i}x = 0_M$인 정수 $m_i \ge 0$이 있고, $f_i$를 한 번 더 곱해 $m_i \ge 1$로 해도 된다. 따라서 모든 $f_i^{m_i}$는 아이디얼 $\operatorname{Ann}_R(x)$에 속하고, 1에 의해 $\operatorname{Ann}_R(x) = R$이다. 그러므로 $x = 1x = 0_M$이다.

**3.** $\varphi(x) = 0$이라 하자. 분수가군의 (2)의 준동형은 $M_{f_i}$의 $\frac{x}{1}$을 $\frac{\varphi(x)}{1} = 0$으로 보내고 단사이므로, 모든 $i$에서 $\frac{x}{1} = 0$이다. 2에 의해 $x = 0_M$이다.

**4.** $6 \cdot 6 - 35 \cdot 1 = 1$이므로 $6\mathbb{Z} + 35\mathbb{Z} = \mathbb{Z}$이고, $\mathbb{Z}$는 정역이므로 $6$과 $35$의 거듭제곱은 $0$이 아니다. $M = \mathbb{Z}_6$, $x = [1]$로 두면 $6x = [0]$이므로 $M_6$에서 $\frac{x}{1} = 0$이지만 $x \ne [0]$이다. 이때 $M_{35}$에서는 $\frac{x}{1} \ne 0$이다. $35^m$은 $6$과 서로소여서 $35^mx = [35^m] \ne [0]$이기 때문이다.
:::
