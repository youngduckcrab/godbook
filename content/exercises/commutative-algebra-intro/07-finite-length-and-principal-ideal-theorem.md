---
written_by: Claude
status: reviewed
sources:
  - ref: stacks-project-algebra
    loc: "절 Dimension, Proposition 00KQ, algebra.tex:14527–14604; Lemma 00KW, algebra.tex:14700–14717 — 앞의 것은 문제 '높이만큼의 원소로 소 아이디얼을 잡기'의 3(국소환의 차원은 극대 아이디얼의 거듭제곱을 품는 아이디얼을 생성하는 데 필요한 원소의 최소 개수이다)과, 뒤의 것은 문제 '원소 하나로 나눈 국소환'의 1, 2 와 같은 결론이다"
  - ref: mathlib4-commutative-algebra
    loc: "Ideal.exists_finset_card_eq_height_of_isNoetherianRing, RingTheory/Ideal/KrullsHeightTheorem.lean:338–352; ringKrullDim_le_ringKrullDim_quotient_add_spanFinrank, RingTheory/Ideal/KrullsHeightTheorem.lean:391 — 앞의 것은 문제 '높이만큼의 원소로 소 아이디얼을 잡기'의 1 과 같은 결론이고, 뒤의 것은 문제 '원소 하나로 나눈 국소환'의 1 을 품는다"
added: 2026-12-29
---

:::exercise[ℝ[X] 위의 가군의 조성열을 모두 구하기]
$R = \mathbb{R}[X]$, $q = (X^2 + 1)^2(X - 1)$이고 $M = R/qR$이라 하자.

1. $M$의 부분가군은 몇 개인가?
2. $M$의 조성열은 몇 개인가? $\operatorname{len}_R M$을 구하라.
3. $\operatorname{len}_R M$과 $\dim_{\mathbb{R}} M$이 다른 까닭을 조성열에서 이웃한 두 항의 몫가군으로 설명하라.
:::

:::solution
**1.** [[correspondence-theorem-for-modules|가군의 대응 정리]]의 (6)에 의해 $M$의 부분가군은 $qR$을 포함하는 $R$의 아이디얼과 하나씩 짝지어진다. [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 이런 아이디얼은 $q$를 나누는 모닉 다항식 $a$에 대한 $aR$이고, $a$는 하나로 정해진다. $X^2 + 1$은 실수 근이 없는 이차식이므로 기약이고 $X - 1$도 기약이다. $\mathbb{R}[X]$는 유일 인수분해 정역이므로 $q$의 모닉 약수는
$$
a_{i,j} = (X^2 + 1)^i(X - 1)^j
$$
$(0 \le i \le 2,\ 0 \le j \le 1)$ 여섯 개이다. 따라서 부분가군은 $6$개이다.

**2.** $aR/qR \subseteq bR/qR$인 것은 정확히 $b \mid a$일 때이다. $a_{i,j}$의 자리에서 진하게 커지면서 사이에 다른 부분가군이 없는 걸음은 $i$나 $j$ 하나를 $1$ 줄이는 것이다. [[composition-series-of-a-module|단순 가군과 가군의 조성열]]의 (2)에 의해 조성열은 $(2, 1)$에서 $(0, 0)$까지 이런 걸음으로 가는 길이다. 걸음은 모두 $3$번이고, 그 가운데 $j$를 줄이는 것이 몇 번째인지로 길이 정해지므로 조성열은 $3$개이고 $\operatorname{len}_R M = 3$이다.

**3.** $p$가 기약 다항식이고 $a = pb$이면, $r$을 $br + aR$로 보내는 $R$-준동형 $R \to bR/aR$은 전사이고 핵은 $pR$이다($br \in pbR$인 것은 정확히 $r \in pR$일 때이다). [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (3)에 의해 $bR/aR \cong R/pR$이다. 조성열에서 이웃한 두 항의 몫가군은 $R/(X^2 + 1)R$과 동형인 것이 둘, $R/(X - 1)R$과 동형인 것이 하나이다. 길이는 이 셋을 하나씩 세지만, $\mathbb{R}$ 위의 차원은 [[basis-of-quotient-of-polynomial-ring|다항식으로 나눈 몫환의 기저]]의 (3)에 의해 앞의 것이 $2$, 뒤의 것이 $1$이다. 그래서 $\dim_{\mathbb{R}} M = 2 + 2 + 1 = 5$이다.
:::

:::exercise[계수체에 따라 달라지는 길이]
체 $k$에 대하여 $A = k[X, Y]/(X^2 + 1, Y^2 + 1)$이라 하자. $A$는 $k$ 위에서 언제나 $4$차원이다. $k$가 $\mathbb{R}$, $\mathbb{C}$, $\mathbb{Z}_3$, $\mathbb{Z}_2$일 때 $A$-가군 $A$의 길이를 각각 구하고, 이 가운데 $A$가 국소환인 경우를 모두 찾아라.
:::

:::solution
먼저 $E_1, \dots, E_n$($n \ge 1$)이 체이면 환 $E = E_1 \times \cdots \times E_n$의 $E$-가군으로서의 길이는 $n$이다. $0 \le j \le n$에 대하여 $N_j$를 $j$보다 큰 번호의 성분이 모두 $0$인 원소 전체라 하면 $N_0, \dots, N_n$은 $E$의 아이디얼이다. $j \ge 1$일 때 $N_j/N_{j-1}$은 $j$번째 성분을 대응시키는 준동형에 의해 $E$-가군 $E_j$와 동형이고, $E_j$의 $0$이 아닌 원소는 $E_j$ 전체를 생성하므로 단순 가군이다. 따라서 이 열은 조성열이다. 환이 동형이면 아이디얼이 하나씩 짝지어지므로 길이도 같다.

$K = k[X]/(X^2 + 1)k[X]$라 하고 $X$의 잉여류를 $i$라 하자. $A \cong K[Y]/(Y^2 + 1)K[Y]$이고 $K$에서 $i^2 = -1$이므로
$$
Y^2 + 1 = (Y - i)(Y + i)
$$
이다. $k$에서 $2 \ne 0$이면 $(Y + i) - (Y - i) = 2i$는 $K$의 가역원이다($i \cdot (-i) = 1$). 그러면 $Y - i$와 $Y + i$가 생성한 아이디얼은 서로소이고, [[comaximal-ideals|서로소인 아이디얼]]의 (2)와 [[chinese-remainder-theorem-for-rings|환의 중국인의 나머지 정리]]의 (3)에 의해 $A \cong K \times K$이다.

*$k = \mathbb{R}$.* $X^2 + 1$은 실수 근이 없으므로 기약이고 $K$는 체이다. $A \cong K \times K$이므로 길이는 $2$이다.

*$k = \mathbb{Z}_3$.* $\mathbb{Z}_3$의 원소의 제곱은 $0$이나 $1$이고 $-1 = 2$가 아니므로 $X^2 + 1$은 근이 없는 이차식이고 기약이다. $K$는 체이고 $2 \ne 0$이므로 길이는 $2$이다.

*$k = \mathbb{C}$.* $X^2 + 1$은 상수항이 서로 다른 두 일차식의 곱이므로 중국인의 나머지 정리에 의해 $K \cong \mathbb{C} \times \mathbb{C}$이다. 따라서 $A \cong \mathbb{C} \times \mathbb{C} \times \mathbb{C} \times \mathbb{C}$이고 길이는 $4$이다.

*$k = \mathbb{Z}_2$.* $X^2 + 1 = (X + 1)^2$이다. $X$, $Y$의 잉여류를 $x$, $y$라 하고 $u = x + 1$, $v = y + 1$이라 하면 $u^2 = v^2 = 0$이다. $1, x, y, xy$가 $A$의 기저이므로 $1, u, v, uv$도 기저이다. $\mathfrak{m} = uA + vA$라 하자. $\mathfrak{m}$은 $u$, $v$, $uv$를 기저로 갖고 $A/\mathfrak{m} \cong \mathbb{Z}_2$이다. 아이디얼의 열
$$
\begin{aligned}
&\{0\} \subseteq uvA \subseteq uA \\
&\qquad \subseteq \mathfrak{m} \subseteq A
\end{aligned}
$$
의 $k$ 위의 차원은 차례로 $0, 1, 2, 3, 4$이다. $uA$는 $u$, $uv$를 기저로 갖기 때문이다. 이웃한 두 항의 몫은 $k$ 위에서 $1$차원이므로 사이에 다른 부분가군이 없고, [[composition-series-of-a-module|단순 가군과 가군의 조성열]]의 (2)에 의해 이 열은 조성열이다. 길이는 $4$이다.

*국소환인 경우.* $k = \mathbb{Z}_2$일 때 $\mathfrak{m}$의 원소의 제곱은 $(bu + cv + euv)^2 = 0$이다. $a \notin \mathfrak{m}$이면 $a = 1 + t$, $t \in \mathfrak{m}$이고 $a^2 = 1 + t^2 = 1$이므로 $a$는 가역원이다. [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (1)에 의해 $A$는 국소환이다. 나머지 세 경우에 $A$는 체 둘 이상의 직곱과 동형이다. 한 성분만 $1$이고 다른 성분이 $0$인 원소와, $1$에서 그것을 뺀 원소가 모두 가역원이 아니므로, 그 항목의 (1)에 의해 국소환이 아니다. 따라서 $\mathbb{Z}_2$일 때만 국소환이다. $\mathbb{C}$와 $\mathbb{Z}_2$에서 길이는 $4$로 같지만 한쪽은 서로 다른 극대 아이디얼이 넷이고 다른 쪽은 하나이다.
:::

:::exercise[길이로 세는 합과 교집합]
$R$이 단위원을 갖는 가환환이고 $M$이 유한 길이인 $R$-가군이며 $N$, $L$이 $M$의 부분가군이라 하자.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{len}_R(N + L) + \operatorname{len}_R(N \cap L) \\
   &\quad = \operatorname{len}_R N + \operatorname{len}_R L
   \end{aligned}
   $$
2. $\operatorname{len}_R N + \operatorname{len}_R L > \operatorname{len}_R M$이면 $N \cap L \ne \{0_M\}$임을 보여라. 부등호를 $\ge$로 바꾸면 거짓이 되는 예를 들어라.
3. $\varphi : M \to M$이 $R$-준동형이면 $\operatorname{len}_R \operatorname{Ker} \varphi = \operatorname{len}_R(M/\varphi(M))$임을 보여라.
:::

:::solution
[[length-of-a-module|가군의 길이]]의 (3)에 의해 $M$의 부분가군과 몫가군은 모두 유한 길이이다.

**1.** [[second-and-third-isomorphism-theorems-for-modules|가군의 제2·제3 동형 정리]]의 (2)에 의해 $N/(N \cap L) \cong (N + L)/L$이다. 가군의 길이의 (5)의 (i)과 (3)에 의해
$$
\begin{aligned}
&\operatorname{len}_R N - \operatorname{len}_R(N \cap L) \\
&\quad = \operatorname{len}_R(N + L) - \operatorname{len}_R L
\end{aligned}
$$
이고, 옮겨 적으면 된다.

**2.** 가군의 길이의 (4)에 의해 $\operatorname{len}_R(N + L) \le \operatorname{len}_R M$이므로 1에서
$$
\begin{aligned}
&\operatorname{len}_R(N \cap L) \\
&\quad \ge \operatorname{len}_R N + \operatorname{len}_R L - \operatorname{len}_R M \\
&\quad > 0
\end{aligned}
$$
이다. 길이가 $0$이 아니므로 가군의 길이의 (1)에 의해 $N \cap L \ne \{0_M\}$이다. $R$이 체 $F$이고 $M = F^2$, $N = F(1, 0)$, $L = F(0, 1)$이면 길이의 합은 $1 + 1 = 2 = \operatorname{len}_F M$이지만 $N \cap L = \{(0, 0)\}$이다.

**3.** [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)에 의해 $M/\operatorname{Ker} \varphi \cong \varphi(M)$이다. 가군의 길이의 (3)과 (5)의 (i)에 의해
$$
\begin{aligned}
&\operatorname{len}_R M - \operatorname{len}_R \operatorname{Ker} \varphi \\
&\quad = \operatorname{len}_R \varphi(M) \\
&\quad = \operatorname{len}_R M - \operatorname{len}_R(M/\varphi(M))
\end{aligned}
$$
이므로 두 길이가 같다.
:::

:::exercise[멈추는 거듭제곱]
$(R, \mathfrak{m})$이 극대 조건을 갖는 국소환이라 하자.

1. $\mathfrak{m}^n = \mathfrak{m}^{n+1}$인 자연수 $n$이 있는 것은 정확히 환 $R$이 유한 길이일 때임을 보여라.
2. $R$이 유한 길이가 아니면, 모든 자연수 $n$에서 환 $R/\mathfrak{m}^n$은 유한 길이이고 $\operatorname{len}_R(R/\mathfrak{m}^n) \ge n$임을 보여라.
3. $k$가 체이고 $R = k \times k[X]$일 때, $\mathfrak{m} = \{0\} \times k[X]$는 $R$의 극대 아이디얼이고 $\mathfrak{m} = \mathfrak{m}^2$이지만 $R$은 유한 길이가 아님을 보여라. 1에서 국소환이라는 가정은 어디에 쓰였는가?
:::

:::solution
**1.** $R$이 유한 길이이면 [[rings-of-finite-length|유한 길이인 환]]의 (4)에 의해 $\mathfrak{m}^n = \{0\}$인 자연수 $n$이 있고, $\mathfrak{m}^{n+1} \subseteq \mathfrak{m}^n = \{0\}$이므로 $\mathfrak{m}^n = \mathfrak{m}^{n+1}$이다. 거꾸로 $\mathfrak{m}^n = \mathfrak{m}^{n+1} = \mathfrak{m}\,\mathfrak{m}^n$이라 하자. $R$이 극대 조건을 가지므로 $R$-가군 $\mathfrak{m}^n$은 유한생성이다([[maximal-condition-on-submodules|극대 조건을 갖는 가군과 환]]의 (1)). [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (5)에 의해 $\mathfrak{m}^n = \{0\}$이고, 유한 길이인 환의 (4)에 의해 $R$은 유한 길이이다.

**2.** 국소환과 소 아이디얼에서의 분수환의 (6)에 의해 $R/\mathfrak{m}^n$은 국소환이고 그 극대 아이디얼은 $\mathfrak{m}$의 상이다. 이 환은 극대 조건을 갖고 극대 아이디얼의 $n$제곱이 $\{0\}$이므로 유한 길이인 환의 (4)에 의해 유한 길이이다. [[length-of-a-module|가군의 길이]]의 (5)의 (ii)에 의해 $R$-가군으로도 유한 길이이고 길이가 같다.

$R$이 유한 길이가 아니므로 1에 의해 모든 자연수 $j$에서 $\mathfrak{m}^{j+1} \ne \mathfrak{m}^j$이다. 또 $\mathfrak{m} \ne R$이다. 따라서
$$
\begin{aligned}
&\mathfrak{m}^n/\mathfrak{m}^n \subseteq \mathfrak{m}^{n-1}/\mathfrak{m}^n \subseteq \cdots \\
&\qquad \subseteq \mathfrak{m}/\mathfrak{m}^n \subseteq R/\mathfrak{m}^n
\end{aligned}
$$
은 이웃한 항이 모두 다른, 길이 $n$인 부분가군의 사슬이다. 가군의 길이의 (1)에 의해 $\operatorname{len}_R(R/\mathfrak{m}^n) \ge n$이다.

**3.** 첫째 성분을 대응시키는 전사 준동형 $R \to k$의 핵이 $\mathfrak{m}$이므로 $R/\mathfrak{m} \cong k$이고 $\mathfrak{m}$은 극대 아이디얼이다. $\mathfrak{m}$은 $e = (0, 1)$이 생성한 아이디얼이고 $e^2 = e$이므로 $\mathfrak{m}^2 = e^2R = \mathfrak{m}$이다. 한편 둘째 성분을 대응시키는 전사 준동형 $R \to k[X]$의 핵 $k \times \{0\}$으로 나눈 환은 $k[X]$이다. 이것은 정역이고 체가 아니므로 $k \times \{0\}$은 극대가 아닌 소 아이디얼이다. 유한 길이인 환의 (1)에 의해 $R$은 유한 길이가 아니다.

$R$은 $(1, 0)$과 $(0, X)$로 생성되는 가환 $k$-대수이므로 [[finitely-generated-algebra|가환환 위의 유한생성 대수]]의 (4)에 의해 극대 조건을 갖는다. 깨진 것은 국소환이라는 가정뿐이다. 1에서 이 가정은 $\mathfrak{m}^n = \mathfrak{m}\,\mathfrak{m}^n$에서 $\mathfrak{m}^n = \{0\}$을 얻는 곳에 쓰였다. 거기에는 $1 - a$($a \in \mathfrak{m}$)가 모두 가역원이라는 것이 필요한데, 여기서는 $e \in \mathfrak{m}$이고 $1 - e = (1, 0)$은 가역원이 아니다.
:::

:::exercise[XW = YZ 위의 극소 소 아이디얼과 높이]
$k$가 체이고 $B = k[X, Y, Z, W]$, $A = B/(XW - YZ)B$이며 $x$, $y$, $z$, $w$가 $X$, $Y$, $Z$, $W$의 잉여류라 하자.

1. $A$가 정역임을 보여라.
2. $xA$ 위의 극소 소 아이디얼을 모두 구하고 그 높이를 구하라.
3. $xA + wA$ 위의 극소 소 아이디얼을 모두 구하고 그 높이를 구하라.
:::

:::solution
**1.** $XW - YZ = hh'$이라 하자. $X$에 대한 차수의 합이 $1$이므로([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (6)의 (i)) 한쪽, 이를테면 $h$는 $k[Y, Z, W]$에 속하고 $h' = aX + b$($a, b \in k[Y, Z, W]$)이다. $ha = W$이고 $hb = -YZ$이다. 첫 식에서 $h$의 $Y$, $Z$에 대한 차수는 $0$이고, 둘째 식에서 $h$의 $W$에 대한 차수는 $0$이다. 따라서 $h$는 $0$이 아닌 상수이고, $XW - YZ$는 $B$의 기약원이다. [[dimension-of-a-hypersurface|초곡면의 크룰 차원과 평면의 소 아이디얼]]의 (2)의 (i)에 의해 $(XW - YZ)B$는 소 아이디얼이고 $A$는 정역이다.

$A$는 [[hilbert-basis-theorem-for-the-maximal-condition|극대 조건에 대한 힐베르트 기저 정리]]의 (3)에 의해 극대 조건을 갖는다.

**2.** $Q$가 $x$를 원소로 갖는 소 아이디얼이면 $yz = xw \in Q$이므로 $y \in Q$이거나 $z \in Q$이다. 따라서 $Q$는 $P_1 = xA + yA$나 $P_2 = xA + zA$를 포함한다. $XW - YZ$는 $XB + YB$와 $XB + ZB$에 모두 속하므로
$$
\begin{aligned}
A/P_1 &\cong B/(XB + YB) \cong k[Z, W], \\
A/P_2 &\cong B/(XB + ZB) \cong k[Y, W]
\end{aligned}
$$
이고, $P_1$과 $P_2$는 소 아이디얼이다. $A/P_1$에서 $z$의 상은 $0$이 아니므로 $z \notin P_1$이고, 마찬가지로 $y \notin P_2$이다. 두 아이디얼 사이에 포함관계가 없으므로 $xA$ 위의 극소 소 아이디얼은 정확히 $P_1$과 $P_2$이다.

$0$이 아닌 $XW - YZ$의 배수는 전체 차수가 $2$ 이상이므로 $X$는 $XW - YZ$의 배수가 아니고 $x \ne 0$이다. $A$는 정역이므로 $x$는 영인자가 아니고, [[krull-principal-ideal-theorem|크룰의 주 아이디얼 정리]]의 (2)에 의해 $\operatorname{ht} P_1 = \operatorname{ht} P_2 = 1$이다.

**3.** $Q$가 $x$와 $w$를 원소로 갖는 소 아이디얼이면 $yz = xw \in Q$이므로 $Q$는 $Q_1 = xA + yA + wA$나 $Q_2 = xA + zA + wA$를 포함한다. 2와 같이 $A/Q_1 \cong k[Z]$, $A/Q_2 \cong k[Y]$이므로 둘은 소 아이디얼이고 서로 포함관계가 없다. 따라서 극소 소 아이디얼은 정확히 $Q_1$과 $Q_2$이다.

[[krull-height-theorem|크룰의 높이 정리]]의 (1)에 의해 두 높이는 $2$ 이하이다. $w$의 상이 $A/P_1 \cong k[Z, W]$에서 $0$이 아니므로 $P_1 \ne Q_1$이고, $\{0\}, P_1, Q_1$은 길이 $2$인 사슬이다. $\{0\}, P_2, Q_2$도 그렇다. 따라서 $\operatorname{ht} Q_1 = \operatorname{ht} Q_2 = 2$이다.
:::

:::exercise[XY = Z³ 위의 기호적 거듭제곱]
$k$가 체이고 $B = k[X, Y, Z]$, $A = B/(XY - Z^3)B$이며 $x$, $y$, $z$가 $X$, $Y$, $Z$의 잉여류라 하자. $P = xA + zA$라 한다.

1. $P$가 소 아이디얼이고 $y \notin P$임을 보여라.
2. $m$이 자연수라 하자. $s \in A$, $s \notin P$이고 $a \in A$이며 $sa \in xA + z^mA$이면 $a \in xA + z^mA$임을 보여라.
3. $P^{(2)} = xA + z^2A$이고 $P^{(3)} = xA$임을 보여라.
4. $P^{(2)} \ne P^2$이고 $P^{(3)} \ne P^{(2)}$임을 보여라.
:::

:::solution
**1.** $XY - Z^3 \in XB + ZB$이므로 $A/P \cong B/(XB + ZB) \cong k[Y]$이다. 이것은 정역이므로 $P$는 소 아이디얼이고, $y$의 상은 $Y \ne 0$이므로 $y \notin P$이다.

**2.** $m \ge 3$이면 $z^m = xyz^{m-3} \in xA$이므로 $xA + z^mA = xA = xA + z^3A$이다. 따라서 $m \le 3$일 때만 보이면 된다. 이때 $XY - Z^3 \in XB + Z^mB$이므로, $B$의 원소의 상이 $xA + z^mA$에 속하는 것은 정확히 그 원소가 $XB + Z^mB$에 속할 때이다.

$s$, $a$가 $S, F \in B$의 상이라 하고, $X$에 $0$을 대입한 것을 $S_0, F_0 \in k[Y, Z]$로 쓰자. $SF \in XB + Z^mB$이므로 $Z^m \mid S_0F_0$이다. $s \notin P$이므로 $S \notin XB + ZB$이고 $Z \nmid S_0$이다. $Z$는 정역 $k[Y, Z]$의 소원이므로($Z$로 나눈 몫환이 정역 $k[Y]$이다) $S_0F_0$에서 $Z$를 하나씩 약분하면 $Z^m \mid F_0$이다. $F - F_0 \in XB$이므로 $F \in XB + Z^mB$이고 $a \in xA + z^mA$이다.

**3.** [[symbolic-power-of-a-prime-ideal|소 아이디얼의 기호적 거듭제곱]]의 정의에 의해 $a \in P^{(n)}$인 것은 정확히 $sa \in P^n$인 $s \notin P$가 있을 때이다.

*$n = 2$.* $P^2$은 $x^2$, $xz$, $z^2$으로 생성되므로 $P^2 \subseteq xA + z^2A$이다. $a \in P^{(2)}$이면 $sa \in P^2 \subseteq xA + z^2A$인 $s \notin P$가 있으므로 2에 의해 $a \in xA + z^2A$이다. 거꾸로 $z^2 \in P^2 \subseteq P^{(2)}$이고, $yx = z^3 \in P^2$이고 $y \notin P$이므로 $x \in P^{(2)}$이다. $P^{(2)}$은 그 항목의 (1)에 의해 아이디얼이므로 $xA + z^2A \subseteq P^{(2)}$이다.

*$n = 3$.* $P^3$은 $x^3$, $x^2z$, $xz^2$, $z^3$으로 생성되고 $z^3 = xy$이므로 $P^3 \subseteq xA = xA + z^3A$이다. 2에 의해 $P^{(3)} \subseteq xA$이다. 거꾸로 $yx = z^3 \in P^3$이고 $y \notin P$이므로 $x \in P^{(3)}$이고 $xA \subseteq P^{(3)}$이다.

**4.** $x \in P^2$이라면 $X$는 $X^2B + XZB + Z^2B + (XY - Z^3)B$에 속한다. 이 아이디얼의 생성원은 모두 전체 차수가 $1$ 이하인 항을 갖지 않으므로 그 아이디얼의 원소도 그렇다. $X$는 전체 차수가 $1$이므로 모순이다. 따라서 $x \notin P^2$이고 $P^{(2)} \ne P^2$이다.

$z^2 \in xA$라면 2에서 본 것과 같이 $Z^2 \in XB + Z^3B$이고, $X$에 $0$을 대입하면 $k[Y, Z]$에서 $Z^3 \mid Z^2$이 되어 모순이다. 따라서 $z^2 \in P^{(2)}$이고 $z^2 \notin P^{(3)}$이다.
:::

:::exercise[높이만큼의 원소로 소 아이디얼을 잡기]
$R$이 극대 조건을 갖고 단위원을 갖는 가환환이라 하자.

1. $P$가 $R$의 소 아이디얼이고 $\operatorname{ht} P = r$이라 하자. $P$가 $x_1R + \cdots + x_rR$ 위의 극소 소 아이디얼이 되는 $x_1, \dots, x_r \in P$가 있음을 보여라.
2. $\operatorname{ht} P$는, $P$가 원소 $s$개로 생성한 어떤 아이디얼 위의 극소 소 아이디얼이 되는 가장 작은 정수 $s \ge 0$임을 보여라.
3. $(R, \mathfrak{m})$이 국소환이면 $\operatorname{kdim} R$은, $\mathfrak{m}^n \subseteq x_1R + \cdots + x_sR$인 $x_1, \dots, x_s \in \mathfrak{m}$과 자연수 $n$이 있는 가장 작은 정수 $s \ge 0$임을 보여라.
:::

:::solution
[[krull-height-theorem|크룰의 높이 정리]]의 (2)에 의해 $R$의 모든 소 아이디얼의 높이는 유한하다.

**1.** $0 \le i \le r$인 정수 $i$에 관한 귀납법으로 다음을 만족하는 $x_1, \dots, x_i \in P$가 있음을 보인다. $I_i = x_1R + \cdots + x_iR$이라 할 때, $Q \subseteq P$이고 $I_i$ 위의 극소 소 아이디얼인 모든 $Q$에서 $\operatorname{ht} Q \ge i$이다.

$i = 0$이면 $I_0 = \{0\}$이고 높이는 $0$ 이상이므로 성립한다. $i < r$이고 $x_1, \dots, x_i$를 얻었다고 하자. [[minimal-prime-ideals|극소 소 아이디얼]]의 (2)에 의해 $I_i$ 위의 극소 소 아이디얼은 유한 개이고, $I_i \subseteq P$이므로 그 가운데 $P$에 포함되는 것이 하나 이상 있다. 이것을 $Q_1, \dots, Q_t$($t \ge 1$)라 하자. 높이 정리의 (1)에 의해 $\operatorname{ht} Q_j \le i < r = \operatorname{ht} P$이므로 $Q_j \ne P$이고, $Q_j \subseteq P$이므로 $P \subseteq Q_j$가 아니다. [[prime-avoidance|소 아이디얼 회피]]의 (1)에 의해 어느 $Q_j$에도 속하지 않는 $x_{i+1} \in P$가 있다.

$Q \subseteq P$가 $I_{i+1}$ 위의 극소 소 아이디얼이라 하자. $I_i \subseteq Q$이므로 극소 소 아이디얼의 (2)에 의해 $Q$는 $I_i$ 위의 어떤 극소 소 아이디얼을 포함하고, 그것은 $P$에 포함되므로 어떤 $Q_j$이다. $x_{i+1} \in Q$이고 $x_{i+1} \notin Q_j$이므로 $Q_j \ne Q$이다. [[height-of-a-prime-ideal|소 아이디얼의 높이]]의 (3)에 의해 $\operatorname{ht} Q \ge \operatorname{ht} Q_j + 1 \ge i + 1$이다. 귀납법이 끝났다.

$i = r$로 두자. $I_r \subseteq P$이므로 $I_r$ 위의 극소 소 아이디얼 $Q \subseteq P$가 있고 $\operatorname{ht} Q \ge r$이다. $Q \ne P$라면 소 아이디얼의 높이의 (3)에 의해 $r = \operatorname{ht} P \ge \operatorname{ht} Q + 1 \ge r + 1$이 되어 모순이다. 따라서 $P = Q$는 $I_r$ 위의 극소 소 아이디얼이다.

**2.** 1에 의해 $s = \operatorname{ht} P$는 조건을 만족한다. $P$가 원소 $s$개로 생성한 아이디얼 위의 극소 소 아이디얼이면 높이 정리의 (1)에 의해 $\operatorname{ht} P \le s$이므로 더 작은 $s$는 없다.

**3.** 높이 정리의 (3)에 의해 $\operatorname{kdim} R = \operatorname{ht} \mathfrak{m}$이다. $x_1, \dots, x_s \in \mathfrak{m}$이고 $I = x_1R + \cdots + x_sR$이라 하자. $R$의 모든 소 아이디얼은 $\mathfrak{m}$에 포함된다([[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (2)). 2에 의해 다음 두 조건이 서로 같음을 보이면 된다: $\mathfrak{m}$이 $I$ 위의 극소 소 아이디얼이다, $\mathfrak{m}^n \subseteq I$인 자연수 $n$이 있다.

앞의 조건이 성립하면 $I$를 포함하는 소 아이디얼은 $\mathfrak{m}$에 포함되므로 $\mathfrak{m}$뿐이고, 극소 소 아이디얼의 (3)에 의해 $\operatorname{rad} I = \mathfrak{m}$이며 $\mathfrak{m}^n \subseteq I$인 자연수 $n$이 있다. 거꾸로 $\mathfrak{m}^n \subseteq I$이고 $Q$가 $I \subseteq Q$인 소 아이디얼이면, [[product-of-finitely-many-ideals|아이디얼의 유한 곱과 거듭제곱]]의 (9)에 의해 $\mathfrak{m} \subseteq Q$이고 $Q = \mathfrak{m}$이다. 따라서 $\mathfrak{m}$은 $I$ 위의 극소 소 아이디얼이다. $\mathfrak{m}$이 $I$ 위의 극소 소 아이디얼이면 $I$를 생성하는 원소는 저절로 $\mathfrak{m}$에 속하므로, 2의 원소를 $\mathfrak{m}$에서만 고르는 것은 제한이 아니다.
:::

:::exercise[원소 하나로 나눈 국소환]
$(R, \mathfrak{m})$이 극대 조건을 갖는 국소환이고 $x \in \mathfrak{m}$이라 하자.

1. $\operatorname{kdim} R \le \operatorname{kdim} R/xR + 1$임을 보여라.
2. $x$가 $R$의 어느 극소 소 아이디얼에도 속하지 않으면 1에서 등호가 성립함을 보여라.
3. 2의 가정을 빼면 등호가 성립하지 않는 예를 들어라.
4. $k$가 체이고 $R = k \times k[X, Y]$, $x = (0, 1)$이면 1의 부등식이 성립하지 않음을 보여라. 1의 풀이에서 국소환이라는 가정은 어디에 쓰였는가?
:::

:::solution
$\overline{R} = R/xR$라 하자. $x \in \mathfrak{m}$이므로 $xR$은 진아이디얼이다. $\overline{R}$은 극대 조건을 갖고([[permanence-of-the-maximal-condition|극대 조건의 유전]]의 (4)), 그 극대 아이디얼은 [[ideals-of-a-quotient-ring|몫환의 극대 아이디얼과 소 아이디얼]]의 (2)와 (4)에 의해 $\mathfrak{m}$의 상 $\overline{\mathfrak{m}}$ 하나이므로 [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (3)에 의해 국소환이다. [[krull-height-theorem|크룰의 높이 정리]]의 (3)에 의해 $R$과 $\overline{R}$의 크룰 차원은 유한하고 각각 $\operatorname{ht} \mathfrak{m}$, $\operatorname{ht} \overline{\mathfrak{m}}$이다.

**1.** $d = \operatorname{kdim} \overline{R}$이라 하자. 문제 '높이만큼의 원소로 소 아이디얼을 잡기'의 1을 $\overline{R}$과 $\overline{\mathfrak{m}}$에 쓰면, $y_1, \dots, y_d \in \mathfrak{m}$이 있어 $\overline{\mathfrak{m}}$이 $y_1, \dots, y_d$의 잉여류로 생성한 아이디얼 위의 극소 소 아이디얼이다. $I = xR + y_1R + \cdots + y_dR$이라 하자. $I \subseteq Q \subseteq \mathfrak{m}$인 소 아이디얼 $Q$의 상은 $y_1, \dots, y_d$의 잉여류를 원소로 갖고 $\overline{\mathfrak{m}}$에 포함되는 소 아이디얼이므로 $\overline{\mathfrak{m}}$과 같고, [[correspondence-theorem-for-rings|환의 대응 정리]]의 (3)에 의해 $Q = \mathfrak{m}$이다. 따라서 $\mathfrak{m}$은 원소 $d + 1$개로 생성한 $I$ 위의 극소 소 아이디얼이고, 크룰의 높이 정리의 (1)에 의해 $\operatorname{kdim} R = \operatorname{ht} \mathfrak{m} \le d + 1$이다.

**2.** $\overline{R}$의 길이 $d$인 소 아이디얼의 사슬을 $R$로 되돌리면, 모두 $x$를 원소로 갖는 $R$의 소 아이디얼의 사슬 $Q_0, \dots, Q_d$를 얻는다. [[minimal-prime-ideals|극소 소 아이디얼]]의 (2)에 의해 $Q \subseteq Q_0$인 $R$의 극소 소 아이디얼 $Q$가 있다. 가정에서 $x \notin Q$이므로 $Q \ne Q_0$이고, $Q, Q_0, \dots, Q_d$는 길이 $d + 1$인 사슬이다. 따라서 $\operatorname{kdim} R \ge d + 1$이고 1과 합쳐 등호를 얻는다.

**3.** $R = \mathbb{Z}_4$, $x = 2$라 하자. $\mathbb{Z}_4$는 유한환이고, 소 아이디얼은 $2 \cdot 2 = 0$에서 $2$를 원소로 가지므로 $\mathfrak{m} = 2\mathbb{Z}_4$ 하나이다. 이 환은 국소환이고 $x$는 극소 소 아이디얼 $\mathfrak{m}$에 속한다. [[krull-dimension|소 아이디얼의 사슬과 크룰 차원]]의 (2)의 (ii)에 의해 $\operatorname{kdim} R = 0$이고 $R/xR \cong \mathbb{Z}_2$의 크룰 차원도 $0$이므로 $\operatorname{kdim} R \ne \operatorname{kdim} R/xR + 1$이다.

**4.** $xR = \{0\} \times k[X, Y]$이고 $R/xR \cong k$이므로 $\operatorname{kdim} R/xR = 0$이다. 한편 $k[X, Y]$의 소 아이디얼의 사슬 $\{0\}, (X), (X, Y)$의 사영 $R \to k[X, Y]$에 의한 역상은 $R$의 길이 $2$인 소 아이디얼의 사슬이다. $R$에 길이 $2$인 사슬이 있으므로 $\operatorname{kdim} R \le 1$일 수 없다.

1에서는 $R$의 크룰 차원이 $\mathfrak{m}$ 하나의 높이와 같고 $x \in \mathfrak{m}$이라는 것을 썼다. 극대 아이디얼이 여럿이면 $x$를 원소로 갖지 않는 극대 아이디얼의 높이는 $R/xR$에 나타나지 않는다. 여기서 $x$를 원소로 갖지 않는 극대 아이디얼 $k \times (X, Y)$의 높이는 $2$ 이상이다.
:::
