---
title: 서로소인 두 동차다항식으로 나눈 몫의 차원
title_en: Dimension of the Quotient by Two Coprime Homogeneous Polynomials
aliases: [서로소인 두 동차다항식의 관계, 두 동차다항식이 생성하는 아이디얼의 차원, syzygies of two coprime polynomials, Hilbert function of two plane curves]
kind: lemma
field: algebraic-geometry
msc: ["13D40", "14N05"]
level: undergrad
summary: 공통인수가 없는 두 동차다항식 F, G의 차수가 m, n이면, d차 동차다항식의 공간을 F의 배수와 G의 배수의 합으로 나눈 몫의 차원은 d가 m + n − 2 이상일 때 언제나 mn이다. aF + bG = 0인 a, b가 뻔한 것뿐이라는 사실로 차원을 센다.
requires: [field, integral-domain, polynomial-ring, polynomial-ring-in-several-variables, exponent-vectors, total-degree-and-homogeneous-polynomials, properties-of-polynomial-rings-in-several-variables, divisibility-in-integral-domains, unique-factorization-domain, uniqueness-when-irreducibles-are-prime, ideal-generated-by-finitely-many-elements, number-of-multisets, binomial-coefficient, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, rank-nullity-over-a-field, quotient-module, modules-vector-spaces-and-abelian-groups, projective-plane-over-a-field]
proof: full
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "4절 Hilbert polynomial. Statement of Bezout's Theorem on intersections of plane curves, p.14(단항식의 개수), p.15(곡선 하나의 경우); 5절 Proof of Bezout's Theorem on intersection of plane curves, p.19와 Exercise 2, p.22"
    checked: original
    note: "출처는 복소수 계수로 쓴다. p.14 가 (2)의 단항식의 개수를 변수 n + 1 개에서 센다. p.15 는 f 하나로 나눈 몫의 d차 부분의 차원을 d ≥ k 와 0 ≤ d < k 로 나누어 적는다. p.19 는 f₁ 로 나눈 환에서 f₂ 를 곱하는 사상의 짧은 완전열로 두 식의 몫의 힐베르트 다항식이 두 차수의 곱임을 얻는다. 이것이 (5)의 (ii)에서 d 가 충분히 큰 경우이다. f₂ 를 곱하는 사상이 단사라는 것은 Exercise 2(p.22)이고, (1)의 (i)이 그 답이다. 이 항목은 d 의 범위를 식으로 적고, 완전열 대신 차원 정리를 쓴다."
  - ref: chen-napkin
    loc: "장 'Bonus: Bézout's theorem', 절 'Hilbert functions of finitely many points', tex/alg-geom/bezout.tex:71–78(정의), :85–121(예); 절 'Hilbert polynomials', :256–263; 절 'Bézout's theorem', :396–428; 장 끝의 문제, :524–547(풀이는 :527–546)"
    checked: original
    note: "출처의 힐베르트 함수 h_I(d) 는 동차 아이디얼 I 로 나눈 환의 d차 부분의 차원이고, I = FS + GS 이면 (5)의 dim(S_d/V_d) 이다. :256–263 이 (2)의 차원을 'balls and urns' 로 센다. 정리(:396–404)는 동차식 하나를 더하면 아이디얼의 차수가 그 식의 차수만큼 곱해진다는 것이고, 장 끝의 문제의 풀이(:527–546)는 힐베르트 다항식의 차로 셈한다. 예 (b)(:96–111)의 아이디얼은 x² 과 y 로 생성한 것이고 값이 d = 0 에서 1, d ≥ 1 에서 2 이다. 예시 '두 거듭제곱 $X^m$과 $Y^n$'에서 m = 2, n = 1 로 둔 것과 같다. 예 (a)(:89–95)의 아이디얼 (x, y) 는 값이 늘 1 이고, 확인 질문 '서로 다른 두 직선의 식 $F$, $G$에서 $S_d/V_d$의 차원은 얼마입니까?'의 한 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $s \ge 0$은 정수이고 $P = k[X_1, \dots, X_s]$는 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이다. 나누어떨어짐 $f \mid h$는 [[polynomial-ring|다항식환]]의 (6)의 것이다. $S = k[X, Y, Z]$이고 $X = X_1$, $Y = X_2$, $Z = X_3$이다. 동차다항식과 동차 부분 $H_{(d)}$는 [[total-degree-and-homogeneous-polynomials|전체 차수와 동차다항식]]의 것이다. $S$는 여러 변수의 다항식환의 (8)의 연산으로 $k$ 위의 [[vector-space-over-a-field|벡터공간]]이고, 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]], 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], 차원 $\dim_k$는 [[dimension-over-a-field|체 위의 차원]]의 것이다.

**공통인수.** $f, g \in P$가 $0$이 아니라 하자. $f$와 $g$가 **차수가 $1$ 이상인 공통인수를 갖지 않는다**는 것은 정확히 $D \mid f$이고 $D \mid g$인 모든 $D \in P$가 상수 다항식일 때이다. 이 항목의 이름에 있는 "서로소"는 이 뜻이다. $fP + gP = P$라는 뜻이 아니다. 예컨대 $S$에서 $X$와 $Y$는 차수가 $1$ 이상인 공통인수를 갖지 않지만 $XS + YS \ne S$이다.

**동차다항식의 공간.** $0$ 이상인 정수 $d$에 대하여 $d$차 동차다항식 전체의 집합을 $S_d \subseteq S$로 쓴다. 영다항식도 $S_d$에 속한다. $d$가 음의 정수이면 $S_d = \{0\}$으로 정한다. $m, n \ge 0$이 정수이고 $F \in S_m$, $G \in S_n$이 $0$이 아닐 때, 정수 $d$마다
$$
\begin{aligned}
V_d = \{aF + bG :{}& a \in S_{d-m}, \\
& b \in S_{d-n}\}
\end{aligned}
$$
이라 한다. $FS + GS$는 [[ideal-generated-by-finitely-many-elements|두 원소로 생성한 아이디얼]]이다.

다음이 성립한다.

1. (공통인수가 없는 두 다항식) $f, g \in P$가 $0$이 아니고 차수가 $1$ 이상인 공통인수를 갖지 않는다고 하자.
   - (i) $b \in P$이고 $f \mid bg$이면 $f \mid b$이다.
   - (ii) $a, b \in P$라 하자. $af + bg = 0$인 것은 정확히 $a = cg$이고 $b = -cf$인 $c \in P$가 있을 때이다. 그런 $c$는 하나뿐이다.
2. ($S_d$의 차원) $S_d$는 $S$의 부분공간이다. $d \ge 0$이면 전체 차수가 $d$인 단항식 $X^{\alpha_1}Y^{\alpha_2}Z^{\alpha_3}$을 한 번씩 늘어놓은 열이 $S_d$의 기저이고 $\dim_k S_d = C(d + 2, 2)$이다. $C$는 [[binomial-coefficient|이항계수]]이다. $d \ge -2$인 모든 정수 $d$에서
   $$
   2\dim_k S_d = (d + 1)(d + 2)
   $$
   이다.

(3)–(5)에서 $m, n \ge 0$은 정수이고 $F \in S_m$, $G \in S_n$은 $0$이 아니며 $d$는 정수이다.

3. (아이디얼의 동차 부분) $F$와 $G$에 공통인수가 있어도 다음이 성립한다.
   - (i) $V_d$는 $S_d$의 부분공간이다. $e$가 정수이고 $W \in S_e$, $H \in V_d$이면 $WH \in V_{d+e}$이다.
   - (ii) $H \in FS + GS$이고 $d \ge 0$이면 $H_{(d)} \in V_d$이다. 따라서 $d \ge 0$이면 $V_d = (FS + GS) \cap S_d$이다.
   - (iii) $m = 0$이거나 $n = 0$이면 $V_d = S_d$이고 $FS + GS = S$이다.
4. (동차인 관계) $F$와 $G$가 차수가 $1$ 이상인 공통인수를 갖지 않는다고 하자. $a \in S_{d-m}$, $b \in S_{d-n}$이고 $aF + bG = 0$이면, $a = cG$이고 $b = -cF$인 $c \in S_{d-m-n}$이 정확히 하나 있다.
5. (차원) $F$와 $G$가 차수가 $1$ 이상인 공통인수를 갖지 않는다고 하자. $S_d/V_d$는 [[quotient-module|몫가군]], 곧 $k$ 위의 벡터공간이고 $\dim_k(S_d/V_d) = \dim_k S_d - \dim_k V_d$이다.
   - (i) 모든 정수 $d$에서
     $$
     \begin{aligned}
     \dim_k V_d &= \dim_k S_{d-m} \\
     &\quad + \dim_k S_{d-n} \\
     &\quad - \dim_k S_{d-m-n}
     \end{aligned}
     $$
     이다.
   - (ii) $d \ge m + n - 2$이면 $\dim_k(S_d/V_d) = mn$이다.
   - (iii) $m, n \ge 1$이고 $d = m + n - 3$이면 $\dim_k(S_d/V_d) = mn - 1$이다.
:::

:::english
Let $k$ be a field. Let $s \ge 0$ be an integer and let $P = k[X_1, \dots, X_s]$ be the polynomial ring in several variables. Divisibility $f \mid h$ is that of item (6) of the entry on polynomial rings. Let $S = k[X, Y, Z]$, where $X = X_1$, $Y = X_2$, $Z = X_3$. Homogeneous polynomials and homogeneous components $H_{(d)}$ are those of the entry on total degree and homogeneous polynomials. $S$ is a vector space over $k$ with the operations of item (8) of the entry on polynomial rings in several variables. Subspaces are those of the entry on span and independence over a field, bases those of the entry on bases over a field, and the dimension $\dim_k$ is that of the entry on dimension over a field.

**Common factors.** Let $f, g \in P$ be nonzero. We say that $f$ and $g$ **have no common factor of degree at least $1$** exactly when every $D \in P$ with $D \mid f$ and $D \mid g$ is a constant polynomial. This is what "coprime" means in the title of this entry. It does not mean that $fP + gP = P$. For example, in $S$ the polynomials $X$ and $Y$ have no common factor of degree at least $1$, but $XS + YS \ne S$.

**Spaces of homogeneous polynomials.** For an integer $d \ge 0$ we write $S_d \subseteq S$ for the set of all homogeneous polynomials of degree $d$. The zero polynomial also belongs to $S_d$. If $d$ is a negative integer, we set $S_d = \{0\}$. Let $m, n \ge 0$ be integers and let $F \in S_m$ and $G \in S_n$ be nonzero. For each integer $d$ put
$$
\begin{aligned}
V_d = \{aF + bG :{}& a \in S_{d-m}, \\
& b \in S_{d-n}\}.
\end{aligned}
$$
$FS + GS$ is the ideal generated by the two elements.

The following hold.

1. (Two polynomials without a common factor) Let $f, g \in P$ be nonzero with no common factor of degree at least $1$.
   - (i) If $b \in P$ and $f \mid bg$, then $f \mid b$.
   - (ii) Let $a, b \in P$. Then $af + bg = 0$ exactly when there is $c \in P$ with $a = cg$ and $b = -cf$. Such $c$ is unique.
2. (Dimension of $S_d$) $S_d$ is a subspace of $S$. If $d \ge 0$, a sequence listing each monomial $X^{\alpha_1}Y^{\alpha_2}Z^{\alpha_3}$ of total degree $d$ exactly once is a basis of $S_d$, and $\dim_k S_d = C(d + 2, 2)$. Here $C$ is the binomial coefficient. For every integer $d \ge -2$,
   $$
   2\dim_k S_d = (d + 1)(d + 2).
   $$

In (3)–(5), $m, n \ge 0$ are integers, $F \in S_m$ and $G \in S_n$ are nonzero, and $d$ is an integer.

3. (Homogeneous parts of the ideal) The following hold even if $F$ and $G$ have a common factor.
   - (i) $V_d$ is a subspace of $S_d$. If $e$ is an integer, $W \in S_e$ and $H \in V_d$, then $WH \in V_{d+e}$.
   - (ii) If $H \in FS + GS$ and $d \ge 0$, then $H_{(d)} \in V_d$. Hence $V_d = (FS + GS) \cap S_d$ for $d \ge 0$.
   - (iii) If $m = 0$ or $n = 0$, then $V_d = S_d$ and $FS + GS = S$.
4. (Homogeneous relations) Suppose that $F$ and $G$ have no common factor of degree at least $1$. If $a \in S_{d-m}$, $b \in S_{d-n}$ and $aF + bG = 0$, then there is exactly one $c \in S_{d-m-n}$ with $a = cG$ and $b = -cF$.
5. (Dimension) Suppose that $F$ and $G$ have no common factor of degree at least $1$. $S_d/V_d$ is a quotient module, that is, a vector space over $k$, and $\dim_k(S_d/V_d) = \dim_k S_d - \dim_k V_d$.
   - (i) For every integer $d$,
     $$
     \begin{aligned}
     \dim_k V_d &= \dim_k S_{d-m} \\
     &\quad + \dim_k S_{d-n} \\
     &\quad - \dim_k S_{d-m-n}.
     \end{aligned}
     $$
   - (ii) If $d \ge m + n - 2$, then $\dim_k(S_d/V_d) = mn$.
   - (iii) If $m, n \ge 1$ and $d = m + n - 3$, then $\dim_k(S_d/V_d) = mn - 1$.
:::

## 직관

$V_d$의 원소는 $a$와 $b$를 골라 만든 $aF + bG$입니다. $a$를 고르는 데 $\dim_k S_{d-m}$만큼, $b$를 고르는 데 $\dim_k S_{d-n}$만큼의 자유가 있습니다. 그런데 서로 다른 $(a, b)$가 같은 $aF + bG$를 줄 수 있으므로 그만큼을 빼야 합니다. 두 쌍이 같은 결과를 주면 그 차는 $aF + bG = 0$을 만족합니다.

$aF + bG = 0$인 쌍 가운데 늘 있는 것은 $G \cdot F + (-F) \cdot G = 0$과 그 배수입니다. 공통인수가 없으면 이것이 전부라는 것이 (1)입니다. 그래서 뺄 양은 배수 $c$를 고르는 자유 $\dim_k S_{d-m-n}$이고, 이것이 (5)의 (i)입니다.

이제 $\frac{1}{2}(d+1)(d+2)$를 넷 더하고 빼면 $d$가 들어 있는 항이 모두 지워지고 $mn$만 남습니다. $F$와 $G$가 어떤 식인지는 셈에 들어오지 않고 두 차수만 들어옵니다. 다만 $\frac{1}{2}(j+1)(j+2)$가 $\dim_k S_j$와 같은 것은 $j \ge -2$일 때뿐이라서 $d \ge m + n - 2$라는 조건이 붙습니다.

## 증명

:::idea
(1)은 $P$에서 기약원이 소원이라는 것을 $f$의 기약원 인수의 개수에 대한 귀납으로 쓴다. (5)는 $b$를 $bG$의 $S_{d-m}F$에 대한 잉여류로 보내는 사상에 차원 정리를 쓴다. 이 사상의 핵이 (4)로 정해진다.
:::

:::hint
$f = pf'$이고 $p$가 기약원이라 하십시오. $p \mid bg$에서 $p \mid b$를 얻을 수 있습니까? 공통인수에 관한 가정은 어디에 쓰입니까?
:::

:::hint
$V_d$의 차원을 한 번에 세지 말고 먼저 $U = \{aF : a \in S_{d-m}\}$으로 나누십시오. $bG \in U$인 $b$는 어떤 것입니까?
:::

:::proof
[[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)와 (1)에 의해 $P$는 정역이고 유일 인수분해 정역이며, $P$의 가역원은 정확히 $0$이 아닌 상수 다항식이다. $S$는 $s = 3$인 경우이다. 진술의 예를 먼저 확인한다. $D \mid X$이고 $D \mid Y$이면 $X = DE$인 $E$가 있고, $D$, $E$는 $0$이 아니며 [[total-degree-and-homogeneous-polynomials|전체 차수]]의 (3)의 (iii)에 의해 $\operatorname{tdeg} D + \operatorname{tdeg} E = 1$이다. $\operatorname{tdeg} D = 1$이면 $E$는 $0$이 아닌 상수이므로 $X \mid D$이고 $X \mid Y$가 되어 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]의 (7)과 어긋난다. 따라서 $D$는 상수이다. $XS + YS$의 원소는 상수항이 $0$이므로 $1 \notin XS + YS$이다.

**(1)** (i) $f$의 길이([[unique-factorization-domain|유일 인수분해 정역]]의 (2)) $r$에 대한 귀납으로, 정해진 $g$와 모든 $f$, $b$에 대하여 $f$와 $g$가 차수가 $1$ 이상인 공통인수를 갖지 않고 $f \mid bg$이면 $f \mid b$임을 보인다. $r = 0$이면 $f$는 가역원이므로 $f \mid b$이다. $r \ge 1$이고 $r - 1$에서 성립한다고 하자. $f$는 $0$도 가역원도 아니므로 유일 인수분해 정역의 (3)에 의해 $f = pf'$인 기약원 $p$와 $f' \in P$가 있고, 같은 항목의 (2)의 (iv)에 의해 $f'$의 길이는 $r - 1$이다. $bg = fq$인 $q$를 잡으면 $p \mid bg$이다. [[uniqueness-when-irreducibles-are-prime|기약원이 모두 소원이면 분해는 유일하다]]의 (2)에 의해 $p$는 [[divisibility-in-integral-domains|소원]]이므로 $p \mid b$이거나 $p \mid g$이다. $p \mid g$이면 $p$는 $f$와 $g$의 공통인수이고 가역원이 아니어서 상수 다항식이 아니므로 가정과 어긋난다. 따라서 $b = pb'$인 $b' \in P$가 있다. $pb'g = pf'q$이므로 [[integral-domain|정역]]의 (1)에 의해 $b'g = f'q$이다. $f'$의 인수는 $f$의 인수이므로 $f'$과 $g$도 차수가 $1$ 이상인 공통인수를 갖지 않는다. 귀납 가정에 의해 $f' \mid b'$이고, 따라서 $f = pf' \mid pb' = b$이다.

(ii) $a = cg$, $b = -cf$이면 $af + bg = cgf - cfg = 0$이다. 거꾸로 $af + bg = 0$이면 $bg = -af$이므로 $f \mid bg$이고, (i)에 의해 $b = -cf$인 $c \in P$가 있다. $af = -bg = cfg$이고 $f \ne 0$이므로 정역의 (1)에 의해 $a = cg$이다. $-cf = -c'f$이면 역시 $c = c'$이므로 $c$는 하나뿐이다.

**(2)** $d < 0$이면 $S_d = \{0\}$은 차원이 $0$인 부분공간이고, $d = -1$과 $d = -2$에서 $(d + 1)(d + 2) = 0$이므로 끝의 등식이 성립한다. $d \ge 0$이라 하자. $E = \{\alpha \in \mathbb{Z}_{\ge 0}^3 : |\alpha| = d\}$는 [[exponent-vectors|지수 벡터]]의 (6)의 (iii)에 의해 유한집합이고, $S_d$는 받침이 $E$에 포함되는 다항식 전체이다. 여러 변수의 다항식환의 (6)의 (i), (ii)에 의해 $S_d$는 합과 상수배에 닫혀 있고 $0$을 포함하므로 부분공간이다. 같은 항목의 (5)의 (ii)에 의해 $S_d$의 원소는 $\alpha \in E$인 $X^\alpha$의 일차결합이고, (8)에 의해 이 단항식들을 한 번씩 늘어놓은 열은 일차독립이다. 따라서 이 열은 $S_d$의 기저이고 $\dim_k S_d = |E|$이다. [[number-of-multisets|중복집합의 개수]]의 (1)에 의해 $|E| = C(d + 2, 2)$이다. 이항계수의 (4)와 (2)에 의해
$$
\begin{aligned}
2\,C(d + 2, 2) &= (d + 2)\,C(d + 1, 1) \\
&= (d + 2)(d + 1)
\end{aligned}
$$
이다.

**동차다항식의 곱.** (3)–(5)에서 다음을 쓴다. $i, j$가 정수이고 $u \in S_i$, $w \in S_j$이면 $uw \in S_{i+j}$이다. $i, j \ge 0$이면 전체 차수의 (2)이고, 어느 하나가 음수이면 $uw = 0$이다.

**(3)** (i) $a \in S_{d-m}$, $b \in S_{d-n}$이면 $aF, bG \in S_d$이므로 $V_d \subseteq S_d$이다. $S_{d-m}$과 $S_{d-n}$이 부분공간이므로 $V_d$는 합과 상수배에 닫혀 있고 $0$을 포함한다. $W(aF + bG) = (Wa)F + (Wb)G$이고 $Wa \in S_{d+e-m}$, $Wb \in S_{d+e-n}$이므로 둘째 문장이 성립한다.

(ii) $H = aF + bG$이고 $a, b \in S$라 하자. $F$의 동차 부분은 $F_{(m)} = F$를 빼면 모두 $0$이므로 전체 차수의 (2)에 의해 $(aF)_{(d)}$는 $d \ge m$이면 $a_{(d-m)}F$이고 $d < m$이면 $0$이다. $G$에서도 같다. 그러므로 $H_{(d)} = (aF)_{(d)} + (bG)_{(d)} \in V_d$이다. $H \in (FS + GS) \cap S_d$이면 $H = H_{(d)} \in V_d$이고, 거꾸로 $V_d \subseteq FS + GS$이고 (i)에 의해 $V_d \subseteq S_d$이다.

(iii) $m = 0$이면 $F$는 $0$이 아닌 상수 다항식이므로 가역원이고, $H \in S_d$이면 $F^{-1}H \in S_d$이므로 $H = (F^{-1}H)F + 0 \cdot G \in V_d$이다. $H \in S$를 아무것이나 잡아도 $H = (F^{-1}H)F \in FS + GS$이다. $n = 0$일 때도 같다.

**(4)** (1)의 (ii)에 의해 $a = cG$이고 $b = -cF$인 $c \in S$가 정확히 하나 있다. $j \ge 0$이 정수이면 (3)의 (ii)에서처럼 $c_{(j)}G = (cG)_{(j+n)} = a_{(j+n)}$이다. $j \ne d - m - n$이면 $j + n \ne d - m$이고 $a \in S_{d-m}$이므로 $a_{(j+n)} = 0$이다. $G \ne 0$이고 $S$는 정역이므로 $c_{(j)} = 0$이다. 전체 차수의 (1)에 의해 $c$는 동차 부분의 합이다. 따라서 $d - m - n \ge 0$이면 $c = c_{(d-m-n)}$이고, $d - m - n < 0$이면 $c = 0$이다. 어느 경우에나 $c \in S_{d-m-n}$이다.

**(5)** [[modules-vector-spaces-and-abelian-groups|가군과 벡터공간·아벨군]]의 (1)에 의해 $k$ 위의 벡터공간은 $k$-가군이고, 몫가군의 (7)의 (i)에 의해 부분공간에 대한 몫은 $k$ 위의 벡터공간이다. $V$가 유한차원 벡터공간이고 $W$가 그 부분공간이면, 몫가군의 (3)의 표준 준동형 $\pi_W : V \to V/W$는 전사인 선형사상이고 핵이 $W$이므로 [[rank-nullity-over-a-field|차원 정리]]의 (2)의 (i)에 의해
$$
\dim_k(V/W) = \dim_k V - \dim_k W
$$
이다. $V = S_d$, $W = V_d$로 두면 (5)의 첫 문장이다.

(i) $U = \{aF : a \in S_{d-m}\}$이라 하자. $a$에 $aF$를 대응시키는 함수 $S_{d-m} \to S_d$는 [[linear-maps-over-a-field|선형사상]]이고, $S$가 정역이고 $F \ne 0$이므로 핵이 $\{0\}$이다. 그 상이 $U$이므로 차원 정리의 (2)의 (i)에 의해 $\dim_k U = \dim_k S_{d-m}$이다. $\pi_U : S_d \to S_d/U$를 표준 준동형이라 하고, 선형사상 $T : S_{d-n} \to S_d/U$를 $T(b) = \pi_U(bG) = bG + U$로 정한다.

$T$의 핵은 $K = \{cF : c \in S_{d-m-n}\}$이다. $b \in \operatorname{Ker} T$이면 $bG = a'F$인 $a' \in S_{d-m}$이 있고, $(-a')F + bG = 0$이므로 (4)에 의해 $b = -cF$인 $c \in S_{d-m-n}$이 있다. 거꾸로 $c \in S_{d-m-n}$이면 $cF \in S_{d-n}$이고 $cF \cdot G = (cG)F \in U$이다. $c$에 $cF$를 대응시키는 선형사상도 핵이 $\{0\}$이므로 $\dim_k K = \dim_k S_{d-m-n}$이다.

$\pi_U$를 $V_d$로 제한한 선형사상의 핵은 $U \cap V_d = U$이고, $\pi_U(aF + bG) = \pi_U(bG) = T(b)$이므로 그 상은 $T$의 상이다. 차원 정리의 (2)의 (i)을 이 제한과 $T$에 쓰면
$$
\begin{aligned}
\dim_k V_d &= \dim_k U + \dim_k \operatorname{Ran} T \\
&= \dim_k S_{d-m} \\
&\quad + \dim_k S_{d-n} - \dim_k K
\end{aligned}
$$
이고, 이것이 (i)의 등식이다.

(ii) $d \ge m + n - 2$이면 $d - m \ge n - 2 \ge -2$, $d - n \ge m - 2 \ge -2$, $d - m - n \ge -2$이고 $d \ge -2$이다. 정수 $t$에 대하여 $q(t) = (t + 1)(t + 2) = t^2 + 3t + 2$로 쓰면 (2)와 (i)에 의해
$$
\begin{aligned}
&2(\dim_k S_d - \dim_k V_d) \\
&\quad = \bigl(q(d) - q(d - m)\bigr) \\
&\qquad - \bigl(q(d - n) - q(d - n - m)\bigr)
\end{aligned}
$$
이다. $q(t) - q(t - m) = 2mt - m^2 + 3m$이므로 오른쪽은 $2md - 2m(d - n) = 2mn$이다.

(iii) $d = m + n - 3$이고 $m, n \ge 1$이면 $d \ge -1$, $d - m = n - 3 \ge -2$, $d - n = m - 3 \ge -2$이고 $d - m - n = -3$이다. $\dim_k S_{-3} = 0$이고 $q(-3) = 2$이므로, (ii)의 계산에서 $q(d - n - m)$ 자리에 $0$을 넣어야 한다. 그러므로
$$
\begin{aligned}
&2(\dim_k S_d - \dim_k V_d) \\
&\quad = 2mn - 2
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[두 거듭제곱 $X^m$과 $Y^n$]
$m, n \ge 1$이고 $F = X^m$, $G = Y^n$이라 합시다. $p$가 두 식을 모두 나누는 기약원이면, $p$는 소원이므로 $p \mid X$이고 $p \mid Y$입니다. 증명의 첫머리에서 본 것처럼 $X$와 $Y$는 차수가 $1$ 이상인 공통인수를 갖지 않으므로 그런 $p$는 없고, $X^m$과 $Y^n$도 그런 공통인수를 갖지 않습니다.

$V_d$는 $X$의 지수가 $m$ 이상이거나 $Y$의 지수가 $n$ 이상인 $d$차 단항식으로 생성됩니다. 그래서 $S_d/V_d$의 차원은 $0 \le i < m$, $0 \le j < n$, $i + j \le d$인 쌍 $(i, j)$의 개수입니다. $i + j$는 커야 $m + n - 2$이므로 $d \ge m + n - 2$이면 $mn$개가 모두 세어집니다. $d = m + n - 3$이면 $(m - 1, n - 1)$ 하나만 빠져 $mn - 1$입니다.

$m = n = 2$이면 $d = 0, 1, 2, 3$에서 차원은 $1, 3, 4, 4$입니다. $m = 2$, $n = 1$이면 $d = 0$에서 $1$이고 $d \ge 1$에서 $2$입니다.
:::

:::example[만나는 점이 없어도 차원은 $mn$]
$k = \mathbb{R}$, $F = X$, $G = X^2 + Y^2 + Z^2$이라 합시다. $m = 1$, $n = 2$입니다. $X$의 인수는 상수이거나 $X$의 상수배이고 $X \nmid G$이므로 차수가 $1$ 이상인 공통인수가 없습니다. [[projective-plane-over-a-field|사영평면]] $\mathbb{P}^2(\mathbb{R})$에서 $F$와 $G$의 값이 모두 $0$인 점은 없습니다. $x = 0$이고 $y^2 + z^2 = 0$이면 $x = y = z = 0$이기 때문입니다. 그래도 $d \ge 1$이면 $S_d/V_d$의 차원은 $2$입니다. 예컨대 $d = 1$이면 $S_1$은 $3$차원이고 $V_1$은 $X$의 상수배 전체이므로 차원은 $3 - 1 = 2$입니다.
:::

:::counterexample[$XY$와 $XZ$에서는 차원이 $d$와 함께 커진다]
$F = XY$, $G = XZ$는 공통인수 $X$를 갖습니다. $Z \cdot F + (-Y) \cdot G = 0$인데, $Z$는 $G$의 배수가 아니므로 (1)의 (ii)가 말하는 꼴이 아닌 관계가 있습니다.

차원도 달라집니다. $d \ge 1$이면 $V_d$는 $X$에 $YS_{d-2} + ZS_{d-2}$의 원소를 곱한 것 전체입니다. $Y$와 $Z$는 차수가 $1$ 이상인 공통인수를 갖지 않으므로 (5)의 (ii)를 $m = n = 1$로 쓰면 $YS_{d-2} + ZS_{d-2}$의 차원은 $\dim_k S_{d-1} - 1$입니다. 따라서
$$
\begin{aligned}
&\dim_k S_d - \dim_k V_d \\
&\quad = \dim_k S_d - \dim_k S_{d-1} + 1 \\
&\quad = (d + 1) + 1 = d + 2
\end{aligned}
$$
입니다. $d = 2$에서는 $mn = 4$와 같지만 $d = 3$에서는 $5$이고, $d$가 커지면 한없이 커집니다.
:::

## 확인 질문

:::check[서로 다른 두 직선의 식 $F$, $G$에서 $S_d/V_d$의 차원은 얼마입니까?]
$F$와 $G$는 $0$이 아닌 $1$차 동차다항식이고 서로의 상수배가 아닙니다. 차수가 $1$ 이상인 공통인수 $D$가 있다면 $F$와 $G$가 모두 $D$의 상수배가 되어 서로의 상수배이므로 그런 $D$는 없습니다. $m = n = 1$이므로 (5)의 (ii)에 의해 $d \ge 0$인 모든 $d$에서 차원은 $1$입니다. 이 $1$은 두 직선이 만나는 점 하나와 맞습니다.
:::

:::check[(5)의 (ii)에서 $d \ge m + n - 2$라는 조건은 어디에 쓰입니까?]
$2\dim_k S_j = (j + 1)(j + 2)$를 $j = d$, $d - m$, $d - n$, $d - m - n$에서 쓰는 데 쓰입니다. 이 등식은 $j \ge -2$에서 성립하고, 넷 가운데 가장 작은 것이 $d - m - n$이므로 $d - m - n \ge -2$이면 넷 모두에서 쓸 수 있습니다. $j = -3$이면 $S_j = \{0\}$이라 왼쪽은 $0$인데 오른쪽은 $2$입니다. (iii)의 $1$만큼의 차이가 여기서 나옵니다.
:::
