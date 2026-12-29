---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "Zerodivisors and total rings of fractions 절, lemma-minimal-prime-reduced-ring(태그 00EU), algebra.tex:4549–4564 — 문제 '극소 소 아이디얼에서의 분수환'의 1은 이 보조정리의 앞부분(멱영원이 0뿐인 환의 극소 소 아이디얼에서의 분수환은 체이다)과 같은 내용이다. 이 문제는 극대 조건을 가정한다"
added: 2026-12-29
---

:::exercise[ℤ²을 한 원소로 나눈 몫]
$N = \mathbb{Z}(4, 6)$이고 $M = \mathbb{Z}^2/N$을 $\mathbb{Z}$-가군으로 보자. $t = (2, 3) + N$, $T = \mathbb{Z}t$라 하자.

1. $\operatorname{Ann}_{\mathbb{Z}}(t) = 2\mathbb{Z}$이고 $M/T \cong \mathbb{Z}$임을 보여라.
2. $\operatorname{Ass}_{\mathbb{Z}}(M)$을 구하여라.
3. $M$의 $0$이 아닌 어떤 원소를 $0$으로 만드는 정수를 모두 구하여라.
:::

:::solution
**1.** $nt = 0$인 것은 정확히 $(2n, 3n) = (4m, 6m)$인 정수 $m$이 있을 때, 곧 $n$이 짝수일 때이다.

$\psi : \mathbb{Z}^2 \to \mathbb{Z}$를 $\psi(a, b) = 3a - 2b$로 두면 $\psi(1, 1) = 1$이므로 $\psi$는 전사인 준동형이다. $3a = 2b$이면 $a$는 짝수이고, $a = 2m$으로 쓰면 $b = 3m$이다. 따라서 $\operatorname{Ker} \psi = \mathbb{Z}(2, 3)$이다. $\psi(4, 6) = 0$이므로 $\psi$는 $(a, b) + N$을 $3a - 2b$로 보내는 전사 준동형 $\overline{\psi} : M \to \mathbb{Z}$를 정하고 그 핵은 $T$이다. [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $M/T \cong \mathbb{Z}$이다.

**2.** 답은 $\{\{0\},\ 2\mathbb{Z}\}$이다. $x \in M$이 $0$이 아니라 하자.

- $x \in T$이면 $x = nt$이고 $n$은 홀수이다. $2t = 0$이므로 $x = t$이고 $\operatorname{Ann}_{\mathbb{Z}}(x) = 2\mathbb{Z}$이다.
- $x \notin T$이면 $\overline{\psi}(x) \ne 0$이다. $nx = 0$이면 $n\overline{\psi}(x) = 0$이므로 $n = 0$이다. 따라서 $\operatorname{Ann}_{\mathbb{Z}}(x) = \{0\}$이다.

$t \ne 0$이고 $(1, 1) + N \notin T$이므로 두 경우가 모두 일어나며, $2\mathbb{Z}$와 $\{0\}$은 소 아이디얼이다. $\{0\} \subseteq T \subseteq M$은 $T \cong \mathbb{Z}/2\mathbb{Z}$, $M/T \cong \mathbb{Z}/\{0\}$이므로 [[prime-filtration-of-a-module|소 아이디얼로 만든 부분가군의 열]]의 (1)의 꼴이고, 이 $M$에서는 열에 나오는 소 아이디얼이 모두 연관 소 아이디얼이다.

**3.** $\mathbb{Z}$는 극대 조건을 가지므로 [[associated-prime-ideal|연관 소 아이디얼]]의 (4)에 의해 답은 $\{0\} \cup 2\mathbb{Z} = 2\mathbb{Z}$, 곧 모든 짝수이다. $2$에서의 계산으로도 바로 보인다.
:::

:::exercise[세 소 아이디얼을 피하는 다항식]
$A = \mathbb{Z}_2[X_1, X_2]$, $X = X_1$, $Y = X_2$이고 $\mathfrak{m} = XA + YA$라 하자.

1. $XA$, $YA$, $(X + Y)A$가 모두 소 아이디얼임을 보여라.
2. $aX + bY$($a, b \in \mathbb{Z}_2$) 꼴의 원소는 모두 1의 세 아이디얼 가운데 하나에 속함을 보여라.
3. 그런데도 세 아이디얼의 어느 것에도 속하지 않는 $\mathfrak{m}$의 원소가 있음을 [[prime-avoidance|소 아이디얼 회피]]로 보이고, 그런 원소 가운데 $X^2$, $XY$, $Y^2$의 합으로 쓸 수 있는 것을 모두 구하여라.
:::

:::solution
**1.** $XA$와 $YA$는 [[minimal-prime-ideals|극소 소 아이디얼]]의 (4)의 (iii)에 의해 소 아이디얼이다. $X$에 $X + Y$를, $Y$에 $Y$를 대입하는 환 준동형을 $\sigma : A \to A$라 하자([[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)). 계수가 $\mathbb{Z}_2$에 있으므로 $\sigma(\sigma(X)) = X + Y + Y = X$이고 $\sigma(\sigma(Y)) = Y$이다. 따라서 $\sigma \circ \sigma$는 항등함수이고 $\sigma$는 환 동형사상이다. $\sigma(XA) = (X + Y)A$이고, 환 동형사상은 소 아이디얼을 소 아이디얼로 보내므로 $(X + Y)A$도 소 아이디얼이다.

**2.** 이런 원소는 $0$, $X$, $Y$, $X + Y$의 넷뿐이다. $0$은 세 아이디얼에 모두 속하고, 나머지는 하나씩에 속한다.

**3.** $\mathfrak{m}$은 세 아이디얼의 어느 것에도 포함되지 않는다. $XA$의 원소는 $X$에 $0$을 대입하면 $0$이 되므로 $Y \notin XA$이고, 마찬가지로 $X \notin YA$이다. $(X + Y)A$의 원소는 $Y$에 $X$를 대입하면 $X + X = 0$이 인수가 되어 $0$이 되므로 $X \notin (X + Y)A$이다. 소 아이디얼 회피의 (1)에 의해 어느 것에도 속하지 않는 $\mathfrak{m}$의 원소가 있다.

$g = aX^2 + bXY + cY^2$($a, b, c \in \mathbb{Z}_2$)이라 하자. 위의 대입을 하면 $XA$의 원소이면 $cY^2 = 0$, $YA$의 원소이면 $aX^2 = 0$, $(X + Y)A$의 원소이면 $(a + b + c)X^2 = 0$이다. 거꾸로

- $c = 0$이면 $g = X(aX + bY) \in XA$이고, $a = 0$이면 $g = Y(bX + cY) \in YA$이다.
- $a + b + c = 0$이면 $b = a + c$이고 $g = (X + Y)(aX + cY) \in (X + Y)A$이다.

따라서 $g$가 세 아이디얼을 모두 피하는 것은 정확히 $a = c = [1]$이고 $a + b + c = b = [1]$일 때이다. 답은 $X^2 + XY + Y^2$ 하나이다. 소 아이디얼 회피는 그런 원소가 있다는 것만 말한다. 2에서 보듯 생성원 $X$, $Y$의 $\mathbb{Z}_2$ 계수 일차결합 가운데에는 없을 수 있다.
:::

:::exercise[정수와 두 변수 다항식환의 교기약 아이디얼]
1. $\mathbb{Z}$의 진아이디얼 가운데 교기약인 것이 정확히 $\{0\}$과, 소수 $p$와 자연수 $n$에 대한 $p^n\mathbb{Z}$임을 보여라.
2. $756\mathbb{Z}$를 교기약 아이디얼들의 교집합으로 써라.
3. $k$가 체이고 $A = k[X_1, X_2]$, $X = X_1$, $Y = X_2$일 때 $Q = X^2A + Y^3A$가 교기약임을 보여라. $Q$보다 큰 아이디얼은 모두 $XY^2$을 품음을 먼저 보여라.
4. 3의 $Q$가 어느 소 아이디얼의 거듭제곱도 아님을 보여라.
:::

:::solution
**1.** $\{0\} = J \cap K$이고 $J \ne \{0\}$, $K \ne \{0\}$이라 하자. $0$이 아닌 $a \in J$, $b \in K$를 잡으면 $ab \in J \cap K$이고 $ab \ne 0$이므로 모순이다. 따라서 $\{0\}$은 교기약이다.

$p^n\mathbb{Z} = J \cap K$이면 $J$와 $K$는 $p^n$을 품으므로 $J = p^i\mathbb{Z}$, $K = p^j\mathbb{Z}$($0 \le i, j \le n$) 꼴이다. $i \le j$이면 $K \subseteq J$이므로 $p^n\mathbb{Z} = K$이고, $j \le i$이면 $p^n\mathbb{Z} = J$이다. 따라서 $p^n\mathbb{Z}$는 교기약이다.

거꾸로 $I$가 교기약인 진아이디얼이라 하자. $\mathbb{Z}$는 극대 조건을 가지므로 [[existence-of-primary-decomposition|준소 분해의 존재]]의 (2)에 의해 $I$는 준소 아이디얼이고, [[primary-ideal|준소 아이디얼]]의 (5)에 의해 $\{0\}$이거나 $p^n\mathbb{Z}$이다.

**2.** $756 = 2^2 \cdot 3^3 \cdot 7$이다. $4$, $27$, $7$은 둘씩 서로소이므로 셋의 배수인 정수는 정확히 $756$의 배수이다. 따라서 $756\mathbb{Z} = 4\mathbb{Z} \cap 27\mathbb{Z} \cap 7\mathbb{Z}$이다.

**3.** [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해 $f \in Q$인 것은 정확히 $f$에 나오는 단항식 $X^iY^j$가 모두 $i \ge 2$이거나 $j \ge 3$일 때이다. 특히 $XY^2 \notin Q$이다.

*$Q \subseteq K$, $K \ne Q$인 아이디얼 $K$는 $XY^2$을 품는다.* $f \in K$이고 $f \notin Q$인 $f$를 잡고, $i \ge 2$이거나 $j \ge 3$인 항을 모두 뺀 것을 $g$라 하자. 뺀 항은 $Q$에 속하므로 $g \in K$이고 $g \ne 0$이다. $g$에 나오는 단항식 $X^iY^j$($i \le 1$, $j \le 2$) 가운데 $i + j$가 가장 작은 것을 하나 잡고 그 계수를 $c$라 하자. $g$에 $X^{1-i}Y^{2-j}$를 곱하면, $g$에 나오는 단항식 $X^{i'}Y^{j'}$은 $i' \le i$이고 $j' \le j$일 때를 빼면 $Q$의 원소가 된다. $i' \le i$이고 $j' \le j$이면 $i + j$가 가장 작으므로 $(i', j') = (i, j)$이다. 따라서
$$
X^{1-i}Y^{2-j}g - cXY^2 \in Q \subseteq K
$$
이고 $cXY^2 \in K$이다. $c \ne 0$이므로 $XY^2 \in K$이다.

$Q = J \cap K$이고 $J \ne Q$, $K \ne Q$이면 $XY^2 \in J \cap K = Q$가 되어 모순이다. 그러므로 $Q$는 교기약이다.

**4.** $Q = P^n$이고 $P$가 소 아이디얼, $n$이 자연수라 하자. $X^2, Y^3 \in Q \subseteq P$이므로 $X, Y \in P$이다. $n = 1$이면 $X \in P = Q$가 되어 모순이다. $n = 2$이면 $XY \in P^2 = Q$가 되어 모순이다. $n \ge 3$이라 하자. $P$는 진아이디얼이고 $X$와 $Y$를 품으므로 $P$의 원소의 상수항은 $0$이고($0$이 아니면 $P$가 $k$의 $0$이 아닌 원소를 품는다), $P^n$의 원소에 나오는 단항식 $X^iY^j$는 $i + j \ge 3$이다. $X^2 \in Q = P^n$이므로 모순이다. $\mathbb{Z}$에서는 $\{0\}$이 아닌 교기약 아이디얼이 모두 소 아이디얼의 거듭제곱이지만 일반의 환에서는 그렇지 않다.
:::

:::exercise[준소 아이디얼과 (Q : x)]
$R$이 단위원을 갖는 가환환이고 $Q$가 $P$-준소 아이디얼이며 $x \in R$이라 하자. $(Q : x) = \{a \in R : ax \in Q\}$는 [[uniqueness-of-primary-decomposition|준소 분해의 유일성]]의 것이다.

1. 다음을 보여라. $x \in Q$이면 $(Q : x) = R$이다. $x \notin P$이면 $(Q : x) = Q$이다. $x \notin Q$이면 $(Q : x)$는 $P$-준소 아이디얼이다.
2. $\mathbb{Z}$에서 $(32\mathbb{Z} : 12)$와 $(27\mathbb{Z} : 12)$를 구하고, 이것으로 $(864\mathbb{Z} : 12)$를 구하여라.
:::

:::solution
**1.** $x \in Q$이면 모든 $a \in R$에서 $ax \in Q$이다.

$x \notin P$라 하자. $a \in (Q : x)$이면 $ax \in Q$이다. $a \notin Q$라면 $x \in \operatorname{rad} Q = P$가 되어 모순이므로 $a \in Q$이다. $Q \subseteq (Q : x)$는 분명하다.

$x \notin Q$라 하자. $1 \cdot x \notin Q$이므로 $(Q : x)$는 진아이디얼이다. $a \in (Q : x)$이면 $xa \in Q$이고 $x \notin Q$이므로 $a \in \operatorname{rad} Q = P$이다. 따라서 $Q \subseteq (Q : x) \subseteq P$이고, [[radical-of-an-ideal|아이디얼의 근기]]의 (2)에 의해
$$
\begin{aligned}
P = \operatorname{rad} Q &\subseteq \operatorname{rad}\,(Q : x) \\
&\subseteq \operatorname{rad} P = P
\end{aligned}
$$
이므로 근기는 $P$이다. 이제 $ab \in (Q : x)$이고 $b \notin P$라 하자. $(ax)b \in Q$이고 $b \notin \operatorname{rad} Q$이므로 $ax \in Q$, 곧 $a \in (Q : x)$이다. 따라서 $(Q : x)$는 $P$-준소 아이디얼이다.

**2.** $32 \mid 12a$인 것은 정확히 $8 \mid 3a$, 곧 $8 \mid a$일 때이므로 $(32\mathbb{Z} : 12) = 8\mathbb{Z}$이다. $27 \mid 12a$인 것은 정확히 $9 \mid 4a$, 곧 $9 \mid a$일 때이므로 $(27\mathbb{Z} : 12) = 9\mathbb{Z}$이다. $864 = 32 \cdot 27$이고 $32$와 $27$은 서로소이므로 $864\mathbb{Z} = 32\mathbb{Z} \cap 27\mathbb{Z}$이다. $12a$가 교집합에 속하는 것은 정확히 두 아이디얼에 모두 속할 때이므로
$$
\begin{aligned}
&(864\mathbb{Z} : 12) \\
&\quad = (32\mathbb{Z} : 12) \cap (27\mathbb{Z} : 12) \\
&\quad = 8\mathbb{Z} \cap 9\mathbb{Z} = 72\mathbb{Z}
\end{aligned}
$$
이다. $12$는 $2\mathbb{Z}$와 $3\mathbb{Z}$에 모두 속하므로 두 성분이 다 커졌지만 근기는 그대로이다.
:::

:::exercise[X²Y와 XY²으로 생성한 아이디얼]
$k$가 체이고 $A = k[X_1, X_2]$, $X = X_1$, $Y = X_2$이며 $\mathfrak{m} = XA + YA$라 하자. $I = X^2YA + XY^2A$이다.

1. 다음 두 줄이 모두 $I$의 군더더기 없는 준소 분해임을 보여라.
   $$
   \begin{aligned}
   I &= XA \cap YA \\
   &\quad \cap (X^2A + Y^2A), \\
   I &= XA \cap YA \cap \mathfrak{m}^3
   \end{aligned}
   $$
2. $\operatorname{Ass}_A(A/I)$를 구하고, 그 원소마다 $(I : f)$가 그것과 같은 $f \in A$를 하나씩 들어라.
3. $I$의 군더더기 없는 준소 분해마다 반드시 나오는 준소 아이디얼을 모두 구하여라.
:::

:::solution
[[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해, 단항식으로 생성한 아이디얼에 $f$가 속하는지는 $f$에 나오는 단항식 $X^iY^j$마다 따로 보면 된다. $X^iY^j$가 속할 조건은 다음과 같다.

- $XA$: $i \ge 1$. $\quad YA$: $j \ge 1$.
- $X^2A + Y^2A$: $i \ge 2$이거나 $j \ge 2$.
- $\mathfrak{m}^3$: $i + j \ge 3$.
- $I$: ($i \ge 2$이고 $j \ge 1$)이거나 ($i \ge 1$이고 $j \ge 2$).

$\mathfrak{m}^3$은 $X^3$, $X^2Y$, $XY^2$, $Y^3$으로 생성된다.

**1.** $i \ge 1$이고 $j \ge 1$이라 하자. $i \ge 2$이거나 $j \ge 2$라는 것과 $i + j \ge 3$이라는 것은 모두 $(i, j) \ne (1, 1)$이라는 것과 같고, 그때가 정확히 $X^iY^j \in I$일 때이다. 따라서 두 등식이 성립한다.

$XA$와 $YA$는 소 아이디얼이므로([[minimal-prime-ideals|극소 소 아이디얼]]의 (4)의 (iii)) 준소이다. $\mathfrak{m}$은 상수항이 $0$인 다항식 전체이고 $A/\mathfrak{m} \cong k$이므로 극대 아이디얼이다. $X^2A + Y^2A$의 근기는 $X$와 $Y$를 품는 진아이디얼이므로 $\mathfrak{m}$이고, [[primary-ideal|준소 아이디얼]]의 (2)에 의해 $X^2A + Y^2A$와 $\mathfrak{m}^3$은 $\mathfrak{m}$-준소이다. 근기 $XA$, $YA$, $\mathfrak{m}$은 서로 다르다. 하나를 빼면 교집합이 $I$보다 커진다. $XA$를 빼면 $Y^3$이, $YA$를 빼면 $X^3$이, 셋째 것을 빼면 $XY$가 나머지 둘에 속하지만 $I$에는 속하지 않는다.

**2.** [[uniqueness-of-primary-decomposition|준소 분해의 유일성]]의 (1)에 의해 $\operatorname{Ass}_A(A/I) = \{XA,\ YA,\ \mathfrak{m}\}$이다($A$는 [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)에 의해 극대 조건을 갖는다). 단항식 $X^aY^b$에 대하여 $f \in (I : X^aY^b)$인 것은 정확히 $f$의 단항식 $X^iY^j$마다 $X^{i+a}Y^{j+b} \in I$일 때이다.

- $X^{i+1}Y^{j+1} \in I$인 것은 정확히 $(i, j) \ne (0, 0)$일 때이므로 $(I : XY) = \mathfrak{m}$이다.
- $X^iY^{j+2} \in I$인 것은 정확히 $i \ge 1$일 때이므로 $(I : Y^2) = XA$이다.
- 마찬가지로 $(I : X^2) = YA$이다.

**3.** $\{XA, YA, \mathfrak{m}\}$의 극소 원소는 $XA$와 $YA$이다. 준소 분해의 유일성의 (3)에 의해 이 둘에 딸린 성분은 분해를 어떻게 잡아도 같고, 1의 분해에서 그것은 $XA$와 $YA$ 자신이다. $\mathfrak{m}$에 딸린 성분은 1의 두 분해에서 $X^2A + Y^2A$와 $\mathfrak{m}^3$으로 서로 다르다($X^2 \notin \mathfrak{m}^3$). 따라서 답은 $XA$와 $YA$이다.
:::

:::exercise[극소 소 아이디얼에서의 분수환]
$R$이 극대 조건을 갖고 단위원을 갖는 가환환이고 $P$가 $R$의 극소 소 아이디얼이라 하자.

1. $R$의 멱영원이 $0$뿐이면 $R_P$가 체이고 $\operatorname{Frac}(R/P)$와 동형임을 보여라.
2. $\mathbb{Z}_{18}$의 극소 소 아이디얼을 모두 구하고, 그 각각에서의 분수환을 $\mathbb{Z}_n$ 꼴의 환과 동형으로 나타내어라. $R$에 $0$이 아닌 멱영원이 있으면 1의 결론에 대하여 무엇을 말할 수 있는가?
:::

:::solution
**1.** [[ideals-of-a-ring-of-fractions|분수환의 아이디얼과 소 아이디얼]]의 (3)의 (iii)에 의해 $R_P$의 소 아이디얼은 $Q \subseteq P$인 $R$의 소 아이디얼 $Q$에 대한 $QR_P$이다. $P$는 극소이므로 그런 $Q$는 $P$뿐이고, $R_P$의 소 아이디얼은 $PR_P$ 하나이다. 같은 항목의 (7)의 (i)에 의해 $R_P$는 극대 조건을 가지므로, [[prime-ideals-avoiding-a-multiplicative-set|곱셈에 닫힌 집합을 피하는 소 아이디얼]]의 (3)에 의해 $PR_P$는 $R_P$의 멱영원 전체이다.

$\frac{a}{s} \in R_P$가 멱영원이라 하자. $\frac{a^n}{s^n} = 0$인 자연수 $n$이 있으므로 $ua^n = 0$인 $u \in R - P$가 있고, $(ua)^n = u^{n-1}(ua^n) = 0$이다. $R$의 멱영원은 $0$뿐이므로 $ua = 0$이고 $\frac{a}{s} = 0$이다. 따라서 $PR_P = \{0\}$이다. $PR_P$는 $R_P$의 극대 아이디얼이므로([[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (4)) [[maximal-and-prime-ideals|극대 아이디얼과 소 아이디얼]]의 (2)에 의해 $R_P/\{0\}$, 곧 $R_P$는 체이다. 다시 국소환의 (4)에 의해 $R_P \cong R_P/PR_P \cong \operatorname{Frac}(R/P)$이다.

**2.** [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (3)과 (4)에 의해 $\mathbb{Z}_{18}$의 소 아이디얼은 $18$을 품는 $\mathbb{Z}$의 소 아이디얼, 곧 $2\mathbb{Z}$와 $3\mathbb{Z}$에서 온다. 그것은 $P_2 = [2]\mathbb{Z}_{18}$과 $P_3 = [3]\mathbb{Z}_{18}$이고, 어느 쪽도 다른 쪽에 포함되지 않으므로 둘 다 극소이다.

[[universal-property-of-the-ring-of-fractions|분수환의 보편 성질]]의 (2)의 (i)을 $[a]$를 $[a]$로 보내는 전사 준동형 $\theta$에 쓴다.

- $P_3$: $\theta : \mathbb{Z}_{18} \to \mathbb{Z}_9$. $[s] \notin P_3$이면 $s$는 $3$의 배수가 아니므로 $\theta([s])$는 가역원이다. $\theta([a]) = [0]$이면 $9 \mid a$이므로 $[2][a] = [0]$이고 $[2] \notin P_3$이다. 따라서 $P_3$에서의 분수환은 $\mathbb{Z}_9$와 동형이다.
- $P_2$: $\theta : \mathbb{Z}_{18} \to \mathbb{Z}_2$. $[s] \notin P_2$이면 $s$는 홀수이므로 $\theta([s]) = [1]$이다. $\theta([a]) = [0]$이면 $2 \mid a$이므로 $[9][a] = [0]$이고 $[9] \notin P_2$이다. 따라서 $P_2$에서의 분수환은 $\mathbb{Z}_2$와 동형이다.

$\mathbb{Z}_{18}$에는 $0$이 아닌 멱영원 $[6]$이 있다($6^2 = 36$). $\mathbb{Z}_9$는 체가 아니므로 1의 가정을 뺄 수 없다. 그러나 $\mathbb{Z}_2$는 체이므로, $0$이 아닌 멱영원이 있다고 해서 모든 극소 소 아이디얼에서 결론이 깨지는 것은 아니다.
:::

:::exercise[원소마다 죽이면 한꺼번에 죽인다]
$R$이 극대 조건을 갖고 단위원을 갖는 가환환이고 $M$이 유한생성 $R$-가군이라 하자. $I$는 $R$의 아이디얼이고, $a \in I$마다 $ax = 0_M$이고 $x \ne 0_M$인 $x \in M$이 있다고 하자($x$는 $a$에 따라 달라도 된다).

1. $x \ne 0_M$이고 모든 $a \in I$에서 $ax = 0_M$인 $x \in M$이 있음을 보여라.
2. $A = \mathbb{Z}_2[X_1, X_2]$, $X = X_1$, $Y = X_2$이고 $M = A/XA \oplus A/YA \oplus A/(X + Y)A$라 하자. $X$, $Y$, $X + Y$는 저마다 $M$의 $0$이 아닌 원소를 $0$으로 만들지만, $X$와 $Y$가 함께 $0$으로 만드는 원소는 $0$뿐임을 보여라. 이것은 1과 어긋나는가?
:::

:::solution
**1.** [[associated-prime-ideal|연관 소 아이디얼]]의 (4)에 의해 $I$는 $\operatorname{Ass}_R(M)$의 원소들의 합집합에 포함된다. $\operatorname{Ass}_R(M)$은 [[prime-filtration-of-a-module|소 아이디얼로 만든 부분가군의 열]]의 (2)에 의해 유한집합이고, $0 \in I$가 이 합집합에 속하므로 공집합이 아니다. 그 원소를 $P_1, \dots, P_r$이라 하면 [[prime-avoidance|소 아이디얼 회피]]의 (2)에 의해 $I \subseteq P_i$인 $i$가 있다. $P_i = \operatorname{Ann}_R(x)$인 $x \in M$은 $0_M$이 아니고, 모든 $a \in I$에서 $ax = 0_M$이다.

**2.** $X$는 $(1 + XA, 0, 0)$을, $Y$는 $(0, 1 + YA, 0)$을, $X + Y$는 $(0, 0, 1 + (X + Y)A)$를 $0$으로 만든다. 세 아이디얼은 문제 '세 소 아이디얼을 피하는 다항식'에서 보았듯 소 아이디얼이므로 이 원소들은 $0$이 아니다.

$(f + XA,\ g + YA,\ h + (X + Y)A)$가 $X$와 $Y$로 모두 $0$이 된다고 하자. $Yf \in XA$이고 $Y \notin XA$이므로 $f \in XA$이다. $Xg \in YA$이고 $X \notin YA$이므로 $g \in YA$이다. $Xh \in (X + Y)A$이고 $X \notin (X + Y)A$이므로 $h \in (X + Y)A$이다. 따라서 이 원소는 $0$이다.

1과 어긋나지 않는다. $I = XA + YA$로 두면 1의 가정은 $X$, $Y$, $X + Y$뿐 아니라 $I$의 모든 원소에 대한 것이다. 1에 의해 $I$에는 $M$의 $0$이 아닌 원소를 $0$으로 만들지 않는 것이 있어야 하고, 같은 문제의 $q = X^2 + XY + Y^2$이 그런 원소이다. $q$는 세 소 아이디얼의 어느 것에도 속하지 않으므로 $qf \in XA$이면 $f \in XA$이고, 나머지 두 성분에서도 같다.
:::

:::exercise[준소 아이디얼의 합과 끝없는 교집합]
$k$가 체이고 $A = k[X_1, X_2]$, $X = X_1$, $Y = X_2$이며 $\mathfrak{m} = XA + YA$라 하자.

1. $P_1 = XA$와 $P_2 = (X + Y^2 - Y)A$가 소 아이디얼이지만 $P_1 + P_2$는 진아이디얼이면서 준소 아이디얼이 아님을 보여라.
2. 자연수 $n$에 대하여 $Q_n = XYA + \mathfrak{m}^n$이 $\mathfrak{m}$-준소 아이디얼임을 보여라.
3. 모든 $Q_n$에 속하는 다항식 전체가 $XYA$임을 보여라. 이것은 준소 아이디얼인가?
:::

:::solution
**1.** $P_1$은 [[minimal-prime-ideals|극소 소 아이디얼]]의 (4)의 (iii)에 의해 소 아이디얼이다. $X$에 $X + Y^2 - Y$를, $Y$에 $Y$를 대입하는 환 준동형 $\tau : A \to A$는, $X$에 $X - Y^2 + Y$를, $Y$에 $Y$를 대입하는 환 준동형과 어느 순서로 합성해도 $X$와 $Y$를 그대로 두고 상수도 그대로 두므로 항등함수가 되어 환 동형사상이다. $\tau(P_1) = P_2$이므로 $P_2$도 소 아이디얼이다.

$J = P_1 + P_2$라 하면 $J = XA + Y(Y - 1)A$이다. $X$에 $0$을 대입하면 $J$의 원소는 $k[Y]$에서 $Y(Y - 1)$의 배수가 된다. $1$은 그런 배수가 아니므로 $J$는 진아이디얼이다. $Y(Y - 1) \in J$이다. 차수를 보면 $Y$는 $Y(Y - 1)$의 배수가 아니므로 $Y \notin J$이다. $(Y - 1)^n$은 $Y$에 $0$을 대입한 값이 $(-1)^n \ne 0$이므로 $Y(Y - 1)$의 배수가 아니고, 따라서 모든 자연수 $n$에서 $(Y - 1)^n \notin J$이다. 그러므로 $J$는 준소 아이디얼이 아니다.

**2.** $n \ge 1$이므로 $\mathfrak{m}^n \subseteq Q_n \subseteq \mathfrak{m}$이다. $\mathfrak{m}^n$의 근기는 $\mathfrak{m}$이므로 [[radical-of-an-ideal|아이디얼의 근기]]의 (2)에 의해 $\operatorname{rad} Q_n = \mathfrak{m}$이다. $\mathfrak{m}$은 상수항이 $0$인 다항식 전체이고 $A/\mathfrak{m} \cong k$이므로 극대 아이디얼이다. [[primary-ideal|준소 아이디얼]]의 (2)에 의해 $Q_n$은 $\mathfrak{m}$-준소이다.

**3.** $XYA \subseteq Q_n$은 모든 $n$에서 분명하다. 거꾸로 $f \notin XYA$라 하자. $f$에는 $i = 0$이거나 $j = 0$인 단항식 $X^iY^j$가 나온다. $n = i + j + 1$로 두면, [[upward-closed-sets-of-exponents|위로 닫힌 지수 집합과 단항식 아이디얼]]의 (5)에 의해 $Q_n$의 원소에 나오는 단항식은 $X$와 $Y$를 모두 인수로 갖거나 지수의 합이 $n$ 이상이므로 $f \notin Q_n$이다.

$XYA$는 준소가 아니다. $XY \in XYA$이고 $X \notin XYA$이며, 모든 자연수 $n$에서 $Y^n \notin XYA$이다. 따라서 준소 아이디얼의 (3)은 유한 개의 교집합에 대해서만 성립한다.
:::
