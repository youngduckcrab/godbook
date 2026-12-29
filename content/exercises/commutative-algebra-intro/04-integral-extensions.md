---
written_by: Claude
status: reviewed
added: 2026-12-29
---

:::exercise[두 제곱근의 합을 2로 나눈 수]
$\mathbb{Z} \subseteq \mathbb{R}$에서 $b = \dfrac{\sqrt{2} + \sqrt{6}}{2}$, $c = \dfrac{\sqrt{2} + \sqrt{3}}{2}$이라 하자.

1. $b$가 $\mathbb{Z}$ 위에서 정수적임을 정수적 관계식을 구해 보여라.
2. $b^{-1}$을 정수 계수로 된 $b$의 다항식으로 나타내고, $b^{-1}$도 $\mathbb{Z}$ 위에서 정수적임을 보여라.
3. $2c$는 $\mathbb{Z}$ 위에서 정수적이지만 $c$는 그렇지 않음을 보여라.
:::

:::solution
**1.** $\sqrt{2}\sqrt{6} = 2\sqrt{3}$이므로 $b^2 = \dfrac{8 + 4\sqrt{3}}{4} = 2 + \sqrt{3}$이다. 따라서 $(b^2 - 2)^2 = 3$, 곧
$$
b^4 - 4b^2 + 1 = 0
$$
이다.

**2.** 1의 식에서 $b(4b - b^3) = 1$이므로 $b^{-1} = 4b - b^3 \in \mathbb{Z}[b]$이다. $b$가 정수적이므로 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $\mathbb{Z}[b]$의 모든 원소가 정수적이다.

**3.** $\sqrt{2}$와 $\sqrt{3}$은 모닉 다항식 $X^2 - 2$, $X^2 - 3$의 근이므로 정수적이고, [[integral-closure-in-a-ring|정수적 폐포와 추이성]]의 (1)에 의해 $2c = \sqrt{2} + \sqrt{3}$도 정수적이다.

$c$가 정수적이면 같은 (1)에 의해 $d = c^2$도 정수적이다. $d = \dfrac{5 + 2\sqrt{6}}{4}$이므로 $(4d - 5)^2 = 24$이고
$$
d^2 - \frac{5}{2}d + \frac{1}{16} = 0
$$
이다. $6$은 정수의 제곱이 아니므로 $\sqrt{6}$은 무리수이고([[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (1)) $d$도 무리수이다. 따라서 $d$의 $\mathbb{Q}$ 위의 최소다항식은 차수가 $1$이 아니고, 위의 식에서 $X^2 - \frac{5}{2}X + \frac{1}{16}$이다. $\mathbb{Z}$는 정수적으로 닫힌 정역이므로([[integrally-closed-domain|정수적으로 닫힌 정역]]의 (3)) $D = \mathbb{Z}$, $E = \mathbb{R}$에 같은 항목의 (6)을 쓰면, 최소다항식의 계수가 모두 정수는 아니므로 $d$는 정수적이 아니다. 따라서 $c$도 정수적이 아니다.
:::

:::exercise[정수적인 원소의 역원]
$R \subseteq B$가 가환환의 확대라 하자.

1. $b \in B$가 정수적 관계식 $b^D + \sum_{e=0}^{D-1} a_e b^e = 0$($a_e \in R$)을 만족하고 $a_0$이 $R$의 가역원이면, $b$는 $B$의 가역원이고 $b^{-1}$은 $R$ 위에서 정수적임을 보여라.
2. $b \in B$가 $B$의 가역원이고 $b^{-1}$이 $R$ 위에서 정수적이면 $b^{-1} \in R[b]$임을 보여라($b$가 정수적이라고 가정하지 않는다).
3. $B$가 $R$의 정수적 확대이면 $R^{\times} = B^{\times} \cap R$임을 보여라. $\mathbb{Z} \subseteq \mathbb{Q}$에서는 어떤가?
4. $\mathbb{Z} \subseteq \mathbb{R}$에서 $b = 3 + \sqrt{7}$은 정수적이지만 $b^{-1}$은 정수적이 아님을 보여라. 1의 어느 가정이 빠졌는가?
:::

:::solution
**1.** $D \ge 1$이므로 관계식을 $b$로 묶으면
$$
b\Bigl(b^{D-1} + \sum_{e=1}^{D-1} a_e b^{e-1}\Bigr) = -a_0
$$
이다. 양변에 $-a_0^{-1}$을 곱하면 $b$가 가역원이고 $b^{-1} \in R[b]$임을 얻는다. $b$가 정수적이므로 [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (ii)에 의해 $R[b]$의 모든 원소가 정수적이다.

**2.** $b^{-1}$의 정수적 관계식을 $b^{-D} + \sum_{e=0}^{D-1} a_e b^{-e} = 0$이라 하자. $D \ge 1$이므로 양변에 $b^{D-1}$을 곱하면
$$
b^{-1} = -\sum_{e=0}^{D-1} a_e b^{D-1-e}
$$
이고, 오른쪽의 지수는 모두 $0$ 이상이므로 $b^{-1} \in R[b]$이다.

**3.** $R$의 가역원은 $B$의 가역원이다. 거꾸로 $b \in R$이 $B$의 가역원이면 $b^{-1}$은 정수적이므로 2에 의해 $b^{-1} \in R[b] = R$이다. 따라서 $b \in R^{\times}$이다. $\mathbb{Z} \subseteq \mathbb{Q}$에서는 $2$가 $\mathbb{Q}$에서 가역원이지만 $\mathbb{Z}$에서는 아니다. $\mathbb{Q}$는 $\mathbb{Z}$의 정수적 확대가 아니다.

**4.** $(b - 3)^2 = 7$이므로 $b^2 - 6b + 2 = 0$이고 $b$는 정수적이다. $b(6 - b) = 2$이므로 $b^{-1} = \dfrac{6 - b}{2} = \dfrac{3 - \sqrt{7}}{2}$이다. $u = b^{-1}$은 $(3 - 2u)^2 = 7$, 곧
$$
u^2 - 3u + \frac{1}{2} = 0
$$
을 만족한다. $\sqrt{7}$이 무리수이므로 $u$도 무리수이고, 이 식의 왼쪽이 $u$의 $\mathbb{Q}$ 위의 최소다항식을 준다. 계수 $\frac{1}{2}$이 정수가 아니므로 [[integrally-closed-domain|정수적으로 닫힌 정역]]의 (6)에 의해 $u$는 정수적이 아니다. $b$의 관계식의 상수항 $2$가 $\mathbb{Z}$의 가역원이 아니어서 1을 쓸 수 없다.
:::

:::exercise[1과 −1에서 값이 같은 다항식]
$F$가 $1 \ne -1$인 체이고 $B = F[X]$, $R = \{f \in B : f(1) = f(-1)\}$이라 하자.

1. $R$이 $1$을 원소로 갖는 $B$의 부분환이고 $B = \{f + gX : f, g \in R\}$임을 보여라. 따라서 $B$는 $R$의 유한 확대이다.
2. $R$이 정수적으로 닫힌 정역이 아님을 보여라.
3. $P = (X^2 - 1)B$가 $R$의 극대 아이디얼임을 보이고, $P$ 위에 있는 $B$의 소 아이디얼을 모두 구하여라.
4. $1 = -1$인 체 $F$에서는 $R$이 무엇이 되는가?
:::

:::solution
**1.** 상수 $1$은 $R$에 속하고, $f, g \in R$이면 $f - g$와 $fg$도 $1$과 $-1$에서의 값이 같으므로 $R$은 부분환이다. $1 \ne -1$이면 $2 = 1 + 1 \ne 0$은 $F$의 가역원이다. $f \in B$에 대하여 $c = \dfrac{f(1) - f(-1)}{2} \in F$로 두면 $f - cX$의 $1$에서의 값은 $\dfrac{f(1) + f(-1)}{2}$이고 $-1$에서의 값도 같다. 따라서 $f - cX \in R$이고 $f = (f - cX) + cX$이다. $c \in F \subseteq R$이므로 $B$는 $1$과 $X$로 생성되는 $R$-가군이다.

**2.** $R$은 정역 $B$의 부분환이므로 정역이다. $X^2 \in R$이고, $X^2 - 1$과 $X^3 - X$는 $1$과 $-1$에서 값이 $0$이므로 $R$에 속한다. $\operatorname{Frac} R$의 원소 $q = \iota_R(X^3 - X)\,\iota_R(X^2 - 1)^{-1}$을 보자. $(X^3 - X)^2 = X^2(X^2 - 1)^2$이므로 $q^2 = \iota_R(X^2)$이고, $q$는 $\iota_R(R)$ 위에서 정수적이다. $q = \iota_R(r)$인 $r \in R$이 있다면 $r(X^2 - 1) = X^3 - X = X(X^2 - 1)$이고 $B$가 정역이므로 $r = X$이다. 그러나 $X$의 값은 $1$에서 $1$, $-1$에서 $-1$이고 둘이 다르므로 $X \notin R$이다. 따라서 $q \notin \iota_R(R)$이고 $R$은 정수적으로 닫힌 정역이 아니다.

**3.** $f(1) = 0$이고 $f(-1) = 0$이면 $f \in (X^2 - 1)B$이다. 실제로 [[factor-theorem-for-polynomials|다항식의 인수 정리와 근의 개수]]의 (2)에 의해 $f = (X - 1)g$이고, $-1$에서의 값에서 $-2g(-1) = 0$이므로 $g(-1) = 0$이고 $X + 1 \mid g$이다. 거꾸로는 분명하다. 따라서 $P$는 $f \in R$을 $f(1)$로 보내는 환 준동형 $R \to F$의 핵이다. 이 준동형은 상수에서 이미 전사이므로 $R/P \cong F$이고, [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $P$는 $R$의 극대 아이디얼이다.

$Q$가 $P$ 위에 있는 $B$의 소 아이디얼이면 $(X - 1)(X + 1) \in P \subseteq Q$이므로 $X - 1 \in Q$이거나 $X + 1 \in Q$이다. $(X - 1)B$와 $(X + 1)B$는 각각 $1$과 $-1$에서의 값을 주는 전사 준동형 $B \to F$의 핵이므로 극대 아이디얼이고, 따라서 $Q$는 둘 가운데 하나와 같다. 거꾸로 $f \in (X - 1)B \cap R$이면 $f(1) = 0$이고 $f(-1) = f(1) = 0$이므로 $f \in P$이다. $P \subseteq (X - 1)B \cap R$은 분명하므로 $(X - 1)B$는 $P$ 위에 있다. $(X + 1)B$도 같다. $1 \ne -1$이므로 두 아이디얼은 다르다($X - 1$의 $-1$에서의 값은 $-2 \ne 0$이다). 답은 $(X - 1)B$와 $(X + 1)B$의 둘이다.

**4.** $1 = -1$이면 조건 $f(1) = f(-1)$은 언제나 성립하므로 $R = B$이다. $F[X]$는 [[integrally-closed-domain|정수적으로 닫힌 정역]]의 (3)에 의해 정수적으로 닫힌 정역이므로 2의 결론도 깨진다.
:::

:::exercise[확대한 아이디얼을 다시 내리기]
$B$가 $R$의 정수적 확대이고 $I$가 $R$의 아이디얼이라 하자.

1. $\operatorname{rad}(IB) \cap R = \operatorname{rad} I$임을 보여라. 여기서 왼쪽의 근기는 $B$에서, 오른쪽의 근기는 $R$에서 잡는다.
2. $\operatorname{rad} I = I$이면 $IB \cap R = I$임을 보여라.
3. 문제 '1과 −1에서 값이 같은 다항식'의 $R \subseteq B$와 $I = (X^2 - 1)R$에서 $IB \cap R$을 구하고, 이것이 $I$와 다름을 보여라. $\operatorname{rad} I$는 무엇인가?
4. $\mathbb{Z} \subseteq \mathbb{Q}$와 $I = 2\mathbb{Z}$에서 1과 2의 등식이 성립하는지 보아라.
:::

:::solution
**1.** $a \in \operatorname{rad} I$이면 $a \in R$이고 $a^n \in I \subseteq IB$인 자연수 $n$이 있으므로 $a \in \operatorname{rad}(IB) \cap R$이다. 거꾸로 $a \in R$이고 $a^n \in IB$인 자연수 $n$이 있으면 $a^n \in IB \cap R \subseteq \operatorname{rad} I$이다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (4)). $\operatorname{rad}(\operatorname{rad} I) = \operatorname{rad} I$이므로([[radical-of-an-ideal|아이디얼의 근기]]의 (2)) $a \in \operatorname{rad} I$이다.

**2.** $I \subseteq IB \cap R \subseteq \operatorname{rad} I = I$이다.

**3.** $IB = (X^2 - 1)B = P$이고 $P \subseteq R$이므로 $IB \cap R = P$이다. $X(X^2 - 1) \in P$이다. 이것이 $I$에 속하면 $X(X^2 - 1) = r(X^2 - 1)$인 $r \in R$이 있고 $r = X \notin R$이 되어 모순이다. 따라서 $IB \cap R \ne I$이다.

$P$는 $R$의 극대 아이디얼이므로 소 아이디얼이고 $I \subseteq P$이므로 $\operatorname{rad} I \subseteq \operatorname{rad} P = P$이다. 한편 환 위에서 정수적인 원소의 (4)에 의해 $P = IB \cap R \subseteq \operatorname{rad} I$이다. 그러므로 $\operatorname{rad} I = P$이고, $\operatorname{rad} I \ne I$이므로 2와 어긋나지 않는다.

**4.** $1 = 2 \cdot \frac{1}{2} \in I\mathbb{Q}$이므로 $I\mathbb{Q} = \mathbb{Q}$이고 $I\mathbb{Q} \cap \mathbb{Z} = \mathbb{Z}$이다. $\operatorname{rad} I = 2\mathbb{Z} = I$이므로 1과 2의 등식이 모두 깨진다. $\mathbb{Q}$가 $\mathbb{Z}$의 정수적 확대가 아니기 때문이다.
:::

:::exercise[국소환과 정수적 확대]
$B$가 $R$의 정수적 확대라 하자.

1. $B$가 국소환이고 극대 아이디얼이 $\mathfrak{n}$이면, $R$도 국소환이고 그 극대 아이디얼은 $\mathfrak{n} \cap R$임을 보여라.
2. $S$를 $5$의 배수가 아닌 정수 $s$에 대한 $\iota(s)$ 전체라 하고, $R = S^{-1}\iota(\mathbb{Z})$, $B = S^{-1}\mathbb{Z}[i]$라 하자. $R$은 국소환이고 $B$는 $R$의 정수적 확대이지만 $B$는 국소환이 아님을 보여라.
3. 1에서 "정수적"을 빼면 거짓임을 보여라.
:::

:::solution
**1.** 문제 '정수적인 원소의 역원'의 3에 의해 $a \in R$이 $R$의 가역원인 것은 정확히 $B$의 가역원일 때, 곧 $a \notin \mathfrak{n}$일 때이다. 따라서 $R$의 가역원이 아닌 원소 전체는 $\mathfrak{n} \cap R$이고, 이것은 $R$의 아이디얼이다. [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 정의에 의해 $R$은 국소환이고 극대 아이디얼은 $\mathfrak{n} \cap R$이다.

**2.** $\iota(\mathbb{Z})$는 $\mathbb{Z}$와 동형이고 $S$는 그 소 아이디얼 $\iota(5)\iota(\mathbb{Z})$의 여집합이므로 국소환의 (4)에 의해 $R$은 국소환이다. $\mathbb{Z}[i]$는 $\iota(\mathbb{Z})$의 유한 확대이므로([[integral-extension-examples|정수적 확대의 예]]의 (1)) [[integral-extension-basic-properties|정수적 확대의 몫환과 분수환, 체]]의 (2)의 (iii)에 의해 $B$는 $R$의 정수적 확대이다.

$\alpha = 2 + i$라 하자. $\frac{\alpha}{1}$이 $B$의 가역원이면 [[ring-of-fractions|곱셈에 닫힌 집합과 분수환]]의 (4)의 (iii)에 의해 $\gamma\alpha = \iota(s)$인 $\gamma \in \mathbb{Z}[i]$와 $5$의 배수가 아닌 정수 $s$가 있다. 노름을 잡으면 [[norm-of-gaussian-integer|가우스 정수의 노름]]의 (2)에 의해 $5N(\gamma) = s^2$이므로 $5 \mid s$가 되어 모순이다. $N(2 - i) = 5$이므로 $\frac{2 - i}{1}$도 가역원이 아니다. 그러나 두 원소의 합은 $\frac{\iota(4)}{1}$이고 $\iota(4) \in S$이므로 가역원이다. 국소환의 (1)의 (나)가 깨지므로 $B$는 국소환이 아니다.

**3.** $\mathbb{Z} \subseteq \mathbb{Q}$에서 $\mathbb{Q}$는 체이므로 국소환이지만 $\mathbb{Z}$는 국소환이 아니다(국소환의 (7)).
:::

:::exercise[위에 있는 소 아이디얼의 개수]
$n$이 자연수이고 $B$가 $R$의 확대이며 $R$-가군으로 원소 $n$개로 생성된다고 하자. $P$가 $R$의 극대 아이디얼이고 $k = R/P$라 하자.

1. $Q_1, \dots, Q_m$이 $P$ 위에 있는 서로 다른 $B$의 소 아이디얼이면 $m \le n$임을 보여라.
2. $n$마다 $m = n$이 되는 예를 $R$이 체 $\mathbb{Q}$인 경우에서 찾아라.
3. $m < n$인 예를 $\iota(\mathbb{Z}) \subseteq \mathbb{Z}[i]$에서 찾아라.
:::

:::solution
**1.** $m \ge 1$이라 하자. $B$는 유한 확대이므로 정수적 확대이다([[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (3)의 (i)). [[incomparability-in-integral-extensions|정수적 확대의 비교 불가능성]]의 (3)에 의해 $Q_j$는 모두 $B$의 극대 아이디얼이고, 서로 다른 극대 아이디얼은 서로소이다([[comaximal-ideals|서로소인 아이디얼]]의 (7)). [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (4)에 의해 $b$를 $(b + Q_1, \dots, b + Q_m)$으로 보내는 함수
$$
\psi : B \to V = \prod_{j=1}^{m} B/Q_j
$$
는 전사이다. $\psi$는 $R$-준동형이고, $P \subseteq Q_j$이므로 $P$의 원소를 곱하면 $V$의 모든 원소가 $0$이 된다. 따라서 $r + P$의 스칼라배를 $r$의 스칼라배로 정할 수 있고, $V$는 $k$ 위의 벡터공간이며([[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)), $B$의 생성원 $n$개의 상으로 생성된다.

$j$번째 성분이 $1 + Q_j$이고 나머지 성분이 $0$인 $V$의 원소를 $v_j$라 하자. $r_1, \dots, r_m \in R$이고 $\sum_{j=1}^{m} r_jv_j = 0$이면 $j$번째 성분에서 $r_j \in Q_j \cap R = P$이다. 곧 $v_1, \dots, v_m$은 $k$ 위에서 일차독립이다. [[dimension-over-a-field|체 위의 차원]]의 (5)의 (iv)에 의해 $n$개로 생성되는 벡터공간에서 길이가 $n$보다 큰 열은 일차종속이므로 $m \le n$이다.

**2.** $f = X(X - 1) \cdots (X - n + 1)$이고 $B = \mathbb{Q}[X]/f\mathbb{Q}[X]$라 하자. 유리수 $a$를 $a$의 잉여류와 같은 것으로 보아 $R = \mathbb{Q} \subseteq B$로 읽는다. [[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)에 의해 $B$는 $1, X, \dots, X^{n-1}$의 잉여류로 생성된다. $P = \{0\}$은 $\mathbb{Q}$의 극대 아이디얼이다. $0 \le c \le n - 1$인 정수 $c$마다 $f(c) = 0$이므로 $g$의 잉여류를 $g(c)$로 보내는 전사 준동형 $B \to \mathbb{Q}$가 있고, 그 핵 $Q_c$는 $B$의 극대 아이디얼이다. $Q_c \cap \mathbb{Q}$는 $\mathbb{Q}$의 진아이디얼이므로 $\{0\}$이다. $X - c$의 잉여류는 $Q_c$에 속하고 $c' \ne c$이면 $Q_{c'}$에 속하지 않으므로 이 $n$개는 서로 다르다. 1에 의해 이것이 전부이다.

**3.** $\mathbb{Z}[i]$는 $1$과 $i$로 생성되므로 $n = 2$이다. $3 \equiv 3 \pmod 4$이므로 [[integral-extension-examples|정수적 확대의 예]]의 (1)의 (ii)에 의해 극대 아이디얼 $\iota(3)\iota(\mathbb{Z})$ 위의 소 아이디얼은 $\iota(3)\mathbb{Z}[i]$ 하나이다. $\iota(2)\iota(\mathbb{Z})$에서도 하나이다.
:::

:::exercise[대수적 정수 전체의 환]
복소수인 대수적 정수 전체의 집합을 $A$라 하자. [[algebraic-integers-form-a-ring|대수적 정수의 합과 곱]]의 (2)에 의해 $A$는 $\mathbb{C}$의 부분환이고 $\iota(\mathbb{Z}) \subseteq A$이다. $0$ 이상인 정수 $n$에 대하여 $\alpha_n = \iota(\sqrt[2^n]{2})$로 둔다. $\alpha_0 = \iota(2)$이다.

1. $A$가 $\iota(\mathbb{Z})$의 정수적 확대임을 보여라.
2. $\alpha_n \in A$이고 $\alpha_nA \subseteq \alpha_{n+1}A$, $\alpha_nA \ne \alpha_{n+1}A$임을 보여라.
3. $A$가 극대 조건을 갖지 않고 $\iota(\mathbb{Z})$의 유한 확대도 아님을 보여라.
4. $b_1, \dots, b_m \in A$이면 $\iota(\mathbb{Z})[b_1, \dots, b_m]$은 극대 조건을 가짐을 보여라.
:::

:::solution
**1.** [[integral-element-over-a-ring|환 위에서 정수적인 원소]]의 (5)의 (iii)에 의해 $A$의 원소는 정확히 $\iota(\mathbb{Z})$ 위에서 정수적인 복소수이다.

**2.** $\alpha_n^{2^n} = \iota(2)$이므로 $\alpha_n$은 $\iota(\mathbb{Z})$ 위에서 정수적이고 $\alpha_n \in A$이다. $\alpha_{n+1}^2$은 양의 실수에서 온 수이고 그 $2^n$제곱이 $\iota(2)$이므로, 양의 거듭제곱근이 하나뿐이라는 것에서([[nth-root|n제곱근]]의 (1)) $\alpha_{n+1}^2 = \alpha_n$이다. 따라서 $\alpha_n \in \alpha_{n+1}A$이다.

$\alpha_nA = \alpha_{n+1}A$라면 $\alpha_{n+1} = \alpha_n\beta = \alpha_{n+1}^2\beta$인 $\beta \in A$가 있고, $\alpha_{n+1} \ne 0$이므로 $\alpha_{n+1}\beta = 1$이다. 양변을 $2^{n+1}$제곱하면 $\iota(2)\beta^{2^{n+1}} = 1$이므로 $\iota\bigl(\frac{1}{2}\bigr) = \beta^{2^{n+1}} \in A$이다. 이것은 유리수인 대수적 정수는 정수라는 것([[rational-algebraic-integers|유리수인 대수적 정수]]의 (1))과 모순이다.

**3.** 2에 의해 오름차순 열 $\alpha_0A \subseteq \alpha_1A \subseteq \cdots$은 멈추지 않으므로 [[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (2)에 의해 $A$는 극대 조건을 갖지 않는다. $\iota(\mathbb{Z})$는 $\mathbb{Z}$와 동형이므로 극대 조건을 갖는다. $A$가 $\iota(\mathbb{Z})$의 유한 확대라면 [[lying-over-and-going-up|누워 있기와 올라가기]]의 (4)의 (i)에 의해 $A$도 극대 조건을 가져야 하므로 모순이다. 따라서 정수적 확대가 유한 확대가 아닐 수 있다.

**4.** 같은 항목의 (4)의 (ii)를 $R_0 = \iota(\mathbb{Z})$와 환 $\iota(\mathbb{Z})[b_1, \dots, b_m]$에 쓰면 된다. $A$의 원소를 유한 개만 써서 만든 부분환은 모두 극대 조건을 갖지만 $A$ 전체는 갖지 않는다.
:::
