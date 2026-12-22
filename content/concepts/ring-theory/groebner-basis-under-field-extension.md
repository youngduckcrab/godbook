---
title: 체를 넓혀도 그뢰브너 기저는 그대로이다
title_en: Gröbner Bases Are Preserved under Field Extension
aliases: [그뢰브너 기저와 체의 확대, Gröbner basis and field extension, 넓힌 체에서 생성한 아이디얼]
kind: proposition
field: ring-theory
msc: ["13P10"]
level: undergrad
summary: 체 F 에서 체 E 로 가는 환 준동형으로 다항식의 계수를 옮기면 나눗셈의 몫과 나머지, S-다항식, 그뢰브너 기저와 축소 그뢰브너 기저가 그대로 옮겨진다. 그래서 다항식이 아이디얼에 속하는지, 아이디얼이 1을 품는지는 계수를 더 큰 체에서 잡아도 달라지지 않는다.
requires: [field, ring-homomorphism, ring-examples, ideal, ideal-generated-by-finitely-many-elements, rational-numbers-field, sqrt2-is-irrational, polynomial-ring-in-several-variables, substitution-in-several-variables, monomial-order, standard-monomial-orders, leading-exponent, multivariate-division, normal-form-modulo-an-ideal, groebner-basis, reduced-groebner-basis, s-polynomial, buchberger-criterion, buchberger-algorithm]
sources:
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4 Elementary computational algebraic geometry methods, Buchberger's Algorithm, 첫째 비고 (p.33); 2.4.1 Basic facts of algebraic geometry in affine space I, Theorem 2.6 뒤의 Remark 의 (2.71) (p.23)"
    checked: original
    note: "출처는 나눗셈과 부흐베르거 알고리즘이 계수체의 덧셈, 곱셈, 나눗셈만 쓰므로, 작은 체에 계수를 둔 다항식을 큰 체에서 계산해도 그뢰브너 기저의 계수는 작은 체에 있다고 말로 설명한다. 한 체를 다른 체의 부분집합으로 본다. 이 항목은 환 준동형 ι 로 옮긴다. 진술 (1)–(6)의 꼴과 증명은 이 사이트가 적었다. (2.71) 뒤의 문장은 큰 체에서 공통 영점이 없을 때 1 을 생성원의 배수의 합으로 쓰는 다항식들의 계수를 작은 체에서 잡을 수 있다고 적는다. (5)의 (ii)와 첫 확인 질문이 이어지는 내용이다."
proof: full
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 0$은 정수, $F$와 $E$는 [[field|체]]이고 $\iota : F \to E$는 $\iota(1) = 1$인 [[ring-homomorphism|환 준동형]]이다. $P = F[X_1, \dots, X_n]$과 $Q = E[X_1, \dots, X_n]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고, $f \in P$의 계수를 $\iota$로 옮긴 다항식 $f^\iota \in Q$는 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 계수 사상의 값이다. $F$를 $E$의 부분집합으로 보지 않는다. $\mathbb{Z}_{\ge 0}^n$ 위의 [[monomial-order|단항식 순서]] $\preceq$를 하나 정해 두고, $P$와 $Q$에서 $\operatorname{lead}$와 $\operatorname{lc}$([[leading-exponent|선두 지수와 선두계수]]), $\operatorname{rem}$([[multivariate-division|여러 다항식으로 나누는 나눗셈]]), $\operatorname{Spol}$([[s-polynomial|S-다항식]]), $\operatorname{Lead}$와 $\operatorname{nf}$([[normal-form-modulo-an-ideal|아이디얼에 대한 표준꼴]]), [[groebner-basis|그뢰브너 기저]], [[reduced-groebner-basis|축소 그뢰브너 기저]]를 모두 이 순서에 관한 것으로 한다. $P$의 원소의 열 $G = (g_1, \dots, g_s)$에 대하여 $G^\iota = (g_1^\iota, \dots, g_s^\iota)$로 쓴다. 다음이 성립한다.

1. (선두 지수와 S-다항식) $\iota$와 계수 사상은 단사이다. $f \in P$이면 $\operatorname{supp} f^\iota = \operatorname{supp} f$이다. $f \ne 0$이면 $f^\iota \ne 0$이고 $\operatorname{lead}(f^\iota) = \operatorname{lead}(f)$, $\operatorname{lc}(f^\iota) = \iota(\operatorname{lc}(f))$이다. $f \ne 0$, $g \ne 0$이면 $\operatorname{Spol}(f^\iota, g^\iota) = \operatorname{Spol}(f, g)^\iota$이다.
2. (나눗셈) $G = (g_1, \dots, g_s)$가 $P$의 영이 아닌 원소의 열이고 $f \in P$라 하자. $f$를 $G$로 나눈 몫이 $q_1, \dots, q_s$이면 $f^\iota$를 $G^\iota$로 나눈 몫은 $q_1^\iota, \dots, q_s^\iota$이고, $\operatorname{rem}_{G^\iota}(f^\iota) = \operatorname{rem}_G(f)^\iota$이다.
3. (넓힌 아이디얼) $I$가 $P$의 [[ideal|아이디얼]]이고 $f_1, \dots, f_t \in P$, $I = f_1P + \cdots + f_tP$이면, $f_1^\iota Q + \cdots + f_t^\iota Q$는 모든 $f \in I$에서 $f^\iota$를 품는 $Q$의 아이디얼 가운데 가장 작다. 따라서 이 아이디얼은 $I$와 $\iota$만으로 정해지고 $I$를 생성하는 열을 어떻게 잡아도 같다. 이것을 $I^E$로 쓴다.
4. (그뢰브너 기저) $I$가 $P$의 아이디얼이고 $G = (g_1, \dots, g_s)$가 $I$의 영이 아닌 원소의 열이라 하자. $G$가 $I$의 그뢰브너 기저인 것은 정확히 $G^\iota$가 $I^E$의 그뢰브너 기저일 때이다. $G$가 $I$의 축소 그뢰브너 기저인 것은 정확히 $G^\iota$가 $I^E$의 축소 그뢰브너 기저일 때이다.
5. (바뀌지 않는 것) $I$와 $J$가 $P$의 아이디얼이고 $f \in P$라 하자.
   - (i) $f \in I$인 것은 정확히 $f^\iota \in I^E$일 때이다.
   - (ii) $1 \in I$인 것은 정확히 $1 \in I^E$일 때이다. 곧 $I = P$인 것은 정확히 $I^E = Q$일 때이다.
   - (iii) $I \subseteq J$인 것은 정확히 $I^E \subseteq J^E$일 때이고, $I = J$인 것은 정확히 $I^E = J^E$일 때이다.
   - (iv) $\operatorname{Lead}(I^E) = \operatorname{Lead}(I)$이고 $\operatorname{nf}_{I^E}(f^\iota) = \operatorname{nf}_I(f)^\iota$이다.
6. (작은 체에서 온 아이디얼) $K$가 $Q$의 아이디얼이라 하자. $K = I^E$인 $P$의 아이디얼 $I$가 있는 것은 정확히 $K$의 축소 그뢰브너 기저의 모든 원소의 모든 계수가 $\iota(F)$에 속할 때이다. 이런 $I$는 많아야 하나이다.
:::

:::english
Let $n \ge 0$ be an integer, let $F$ and $E$ be fields and let $\iota : F \to E$ be a ring homomorphism with $\iota(1) = 1$. Let $P = F[X_1, \dots, X_n]$ and $Q = E[X_1, \dots, X_n]$ be the polynomial rings in several variables; for $f \in P$, $f^\iota \in Q$ is the polynomial obtained by applying $\iota$ to the coefficients of $f$. We do not regard $F$ as a subset of $E$. Fix a monomial order $\preceq$ on $\mathbb{Z}_{\ge 0}^n$. In both $P$ and $Q$, the leading exponent $\operatorname{lead}$, the leading coefficient $\operatorname{lc}$, the remainder $\operatorname{rem}$, the S-polynomial $\operatorname{Spol}$, the set $\operatorname{Lead}$, the normal form $\operatorname{nf}$, Gröbner bases and reduced Gröbner bases are all taken with respect to this order. For a sequence $G = (g_1, \dots, g_s)$ of elements of $P$ write $G^\iota = (g_1^\iota, \dots, g_s^\iota)$. The following hold.

1. (Leading exponents and S-polynomials) The map $\iota$ and the map $f \mapsto f^\iota$ are injective. If $f \in P$, then $\operatorname{supp} f^\iota = \operatorname{supp} f$. If $f \ne 0$, then $f^\iota \ne 0$, $\operatorname{lead}(f^\iota) = \operatorname{lead}(f)$ and $\operatorname{lc}(f^\iota) = \iota(\operatorname{lc}(f))$. If $f \ne 0$ and $g \ne 0$, then $\operatorname{Spol}(f^\iota, g^\iota) = \operatorname{Spol}(f, g)^\iota$.
2. (Division) Let $G = (g_1, \dots, g_s)$ be a sequence of nonzero elements of $P$ and $f \in P$. If $q_1, \dots, q_s$ are the quotients of $f$ on division by $G$, then $q_1^\iota, \dots, q_s^\iota$ are the quotients of $f^\iota$ on division by $G^\iota$, and $\operatorname{rem}_{G^\iota}(f^\iota) = \operatorname{rem}_G(f)^\iota$.
3. (The extended ideal) Let $I$ be an ideal of $P$ and $f_1, \dots, f_t \in P$ with $I = f_1P + \cdots + f_tP$. Then $f_1^\iota Q + \cdots + f_t^\iota Q$ is the smallest ideal of $Q$ containing $f^\iota$ for every $f \in I$. Hence this ideal is determined by $I$ and $\iota$ and is the same for every sequence generating $I$. It is denoted by $I^E$.
4. (Gröbner bases) Let $I$ be an ideal of $P$ and $G = (g_1, \dots, g_s)$ a sequence of nonzero elements of $I$. Then $G$ is a Gröbner basis of $I$ if and only if $G^\iota$ is a Gröbner basis of $I^E$, and $G$ is a reduced Gröbner basis of $I$ if and only if $G^\iota$ is a reduced Gröbner basis of $I^E$.
5. (What does not change) Let $I$ and $J$ be ideals of $P$ and $f \in P$.
   - (i) $f \in I$ if and only if $f^\iota \in I^E$.
   - (ii) $1 \in I$ if and only if $1 \in I^E$. That is, $I = P$ if and only if $I^E = Q$.
   - (iii) $I \subseteq J$ if and only if $I^E \subseteq J^E$, and $I = J$ if and only if $I^E = J^E$.
   - (iv) $\operatorname{Lead}(I^E) = \operatorname{Lead}(I)$ and $\operatorname{nf}_{I^E}(f^\iota) = \operatorname{nf}_I(f)^\iota$.
6. (Ideals coming from the smaller field) Let $K$ be an ideal of $Q$. There is an ideal $I$ of $P$ with $K = I^E$ if and only if all coefficients of all elements of the reduced Gröbner basis of $K$ belong to $\iota(F)$. There is at most one such $I$.
:::

## 직관

유리수 계수 연립방정식의 해를 실수나 복소수에서 찾을 때가 많습니다. 그렇다면 그뢰브너 기저도 실수 계수 다항식환에서 다시 구해야 할까요? 그럴 필요가 없습니다.

나눗셈과 S-다항식을 계산할 때 쓰는 것은 계수의 덧셈, 곱셈과 $0$이 아닌 계수의 역원뿐입니다. 계수가 모두 유리수이면 계산 도중에 유리수가 아닌 수가 나올 일이 없습니다. 어느 항을 지울지는 지수만 보고 정하고, 계수가 $0$인지 아닌지는 더 큰 체에서 보아도 같습니다. 그래서 $F$에서 한 계산을 $\iota$로 옮기면 $E$에서 한 계산과 한 줄씩 똑같습니다.

여기서 뜻밖의 결과가 나옵니다. $f \in I^E$라는 것은 $E$의 계수를 자유롭게 써서 $f$를 생성원의 배수의 합으로 쓸 수 있다는 뜻입니다. 그런데 $f$와 생성원의 계수가 $F$에서 온 것이면, $E$의 계수로 쓸 수 있을 때 $F$의 계수로도 쓸 수 있습니다. $1$을 쓸 수 있는지도 마찬가지입니다.

## 증명

:::idea
나눗셈의 몫과 나머지는 세 조건으로 하나로 정해진다. 그 조건은 등식 하나와 받침에 대한 조건들이고, 단사인 $\iota$로 계수를 옮겨도 유지된다. S-다항식도 그대로 옮겨지므로 부흐베르거 판정이 옮겨진다.
:::

:::hint
(4)에서 $I^E$의 원소는 $f^\iota$ 꼴이 아닐 수 있습니다. 그래서 정의로 바로 확인하지 말고, 유한 개의 S-다항식만 보는 [[buchberger-criterion|부흐베르거 판정]]을 쓰세요.
:::

:::proof
“나눗셈 (2)”처럼 쓴 것은 [[multivariate-division|여러 다항식으로 나누는 나눗셈]]의 번호이고, “대입 (3)”은 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 번호이다. 대입 (3)에 의해 $f$에 $f^\iota$를 대응시키는 함수 $P \to Q$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 $\iota(c)$로, $X^\alpha$를 $X^\alpha$로 보낸다.

**1의 증명.** $a \in F$이고 $a \ne 0$이면 $\iota(a)\iota(a^{-1}) = \iota(1) = 1 \ne 0$이므로 $\iota(a) \ne 0$이고 $\iota(a^{-1}) = \iota(a)^{-1}$이다. [[ring-homomorphism|환 준동형]]의 (2)에 의해 $\iota$는 단사이다. 대입 (3)의 (i)에 의해 계수 사상은 단사이고 $\operatorname{supp} f^\iota = \operatorname{supp} f$이다. $f \ne 0$이면 두 받침의 최대 원소가 같고, 그 자리의 계수는 $\iota(\operatorname{lc}(f))$이다. S-다항식의 정의에 나오는 지수는 선두 지수로만 정해지므로 $f^\iota$, $g^\iota$에서도 같고, 정의의 식에 계수 사상을 쓰면 $\iota(\operatorname{lc}(f)^{-1}) = \operatorname{lc}(f^\iota)^{-1}$에 의해 마지막 등식이 나온다.

**2의 증명.** (1)에 의해 $G^\iota$는 $Q$의 영이 아닌 원소의 열이고 선두 지수가 $G$와 같으므로, 나눗셈의 집합 $\Delta_0, \dots, \Delta_s$도 $G$와 $G^\iota$에서 같다. $r = \operatorname{rem}_G(f)$라 하자. $f = q_1g_1 + \cdots + q_sg_s + r$에 계수 사상을 쓰면 $f^\iota = q_1^\iota g_1^\iota + \cdots + q_s^\iota g_s^\iota + r^\iota$이다. $\operatorname{supp} q_i^\iota = \operatorname{supp} q_i$이고 $\operatorname{supp} r^\iota = \operatorname{supp} r$이므로 받침에 대한 두 조건도 성립한다. 나눗셈 (2)의 유일성에 의해 결론이 나온다.

**3의 증명.** $f \in I$이면 $f = f_1h_1 + \cdots + f_th_t$인 $h_1, \dots, h_t \in P$가 있고 $f^\iota = f_1^\iota h_1^\iota + \cdots + f_t^\iota h_t^\iota$이다. 따라서 이 아이디얼은 모든 $f^\iota$($f \in I$)를 품는다. $Q$의 아이디얼 $K$가 모든 $f^\iota$를 품으면 $f_1^\iota, \dots, f_t^\iota \in K$이므로 [[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)에 의해 $f_1^\iota Q + \cdots + f_t^\iota Q \subseteq K$이다. 이런 뜻으로 가장 작은 아이디얼은 하나뿐이다. [[groebner-basis|그뢰브너 기저]]의 (4)와 (1)에 의해 $P$의 모든 아이디얼은 유한 개의 원소로 생성되므로 $I^E$는 모든 $I$에서 정해진다.

**4의 증명.** $G$가 $I$의 그뢰브너 기저라 하자. 그뢰브너 기저의 (1)에 의해 $I = g_1P + \cdots + g_sP$이고 (3)에 의해 $I^E = g_1^\iota Q + \cdots + g_s^\iota Q$이다. $i < j$이면 부흐베르거 판정의 (1)에 의해 $\operatorname{rem}_G(\operatorname{Spol}(g_i, g_j)) = 0$이고, (1)과 (2)에 의해
$$
\begin{aligned}
&\operatorname{rem}_{G^\iota}(\operatorname{Spol}(g_i^\iota, g_j^\iota)) \\
&\quad = \operatorname{rem}_{G^\iota}(\operatorname{Spol}(g_i, g_j)^\iota) \\
&\quad = \operatorname{rem}_G(\operatorname{Spol}(g_i, g_j))^\iota = 0
\end{aligned}
$$
이다. 부흐베르거 판정의 (1)에 의해 $G^\iota$는 $I^E$의 그뢰브너 기저이다. 거꾸로 $G^\iota$가 $I^E$의 그뢰브너 기저라 하자. $f \in I$이면 $f^\iota \in I^E$이므로 그뢰브너 기저의 (3)에 의해 $\operatorname{rem}_G(f)^\iota = \operatorname{rem}_{G^\iota}(f^\iota) = 0$이고, 계수 사상은 단사이므로 $\operatorname{rem}_G(f) = 0$이다. 그뢰브너 기저의 (2)의 (iii) ⇒ (i)에 의해 $G$는 $I$의 그뢰브너 기저이다.

축소 그뢰브너 기저의 두 조건 가운데 (나)는 받침과 선두 지수에 대한 것이므로 (1)에 의해 $G$와 $G^\iota$에서 같은 조건이다. (가)는 $\iota$가 단사이고 $\iota(1) = 1$이므로 $\operatorname{lc}(g_i) = 1$과 $\iota(\operatorname{lc}(g_i)) = 1$이 같은 조건이라는 데에서 나온다.

**5의 증명.** $I$의 그뢰브너 기저 $G$를 하나 잡는다. (4)에 의해 $G^\iota$는 $I^E$의 그뢰브너 기저이다. (i) 그뢰브너 기저의 (3)과 (2)에 의해 $f^\iota \in I^E$인 것은 정확히 $\operatorname{rem}_G(f)^\iota = 0$, 곧 $\operatorname{rem}_G(f) = 0$, 곧 $f \in I$일 때이다. (ii) $1^\iota = 1$이므로 (i)의 특별한 경우이다. 아이디얼이 $1$을 품는 것은 환 전체라는 것과 같다. (iii) $I \subseteq J$이면 $J^E$는 모든 $f^\iota$($f \in I$)를 품으므로 (3)에 의해 $I^E \subseteq J^E$이다. 거꾸로 $I^E \subseteq J^E$이고 $f \in I$이면 $f^\iota \in J^E$이고 (i)에 의해 $f \in J$이다. 같음은 두 포함을 합친 것이다. (iv) $G$와 $G^\iota$의 선두 지수가 같으므로 그뢰브너 기저의 (2)의 (ii)에 의해 두 $\operatorname{Lead}$가 같다. 그뢰브너 기저의 (2)의 (iv)와 (2)에 의해 $\operatorname{nf}_{I^E}(f^\iota) = \operatorname{rem}_{G^\iota}(f^\iota) = \operatorname{rem}_G(f)^\iota = \operatorname{nf}_I(f)^\iota$이다.

**6의 증명.** $K = I^E$이고 $G$가 $I$의 축소 그뢰브너 기저이면([[reduced-groebner-basis|축소 그뢰브너 기저]]의 (1)에 의해 있다) (4)에 의해 $G^\iota$는 $K$의 축소 그뢰브너 기저이다. 축소 그뢰브너 기저의 (2)에 의해 $K$의 축소 그뢰브너 기저의 원소는 $G^\iota$의 항들뿐이고, 그 계수는 $\iota(F)$에 속한다. 거꾸로 $(k_1, \dots, k_s)$가 $K$의 축소 그뢰브너 기저이고 모든 계수가 $\iota(F)$에 속한다고 하자. $\iota$는 단사이므로 계수마다 그것으로 옮겨지는 $F$의 원소가 하나뿐이고, 그것을 계수로 갖는 $h_i \in P$는 $h_i^\iota = k_i$이다. $I = h_1P + \cdots + h_sP$로 두면 (3)과 그뢰브너 기저의 (1)에 의해 $I^E = k_1Q + \cdots + k_sQ = K$이다. 하나뿐이라는 것은 (5)의 (iii)이다.
:::

## 예시와 반례

:::example[유리수에서 계산한 기저를 실수에서 쓰기]
$\mathbb{Q}$는 $\mathbb{R}$의 부분체이므로([[rational-numbers-field|유리수체]]의 (1)) $\iota : \mathbb{Q} \to \mathbb{R}$, $\iota(x) = x$는 $1$을 $1$로 보내는 환 준동형입니다. $P = \mathbb{Q}[X, Y]$, $I = (X^2 + Y^2)P + (XY - 1)P$라 하면 [[buchberger-algorithm|부흐베르거 알고리즘]]의 둘째 예에 의해 [[standard-monomial-orders|사전식 순서]]의 축소 그뢰브너 기저는 $\{X + Y^3,\ Y^4 + 1\}$입니다. (4)에 의해 실수 계수 다항식환 $Q$에서 같은 식 $X^2 + Y^2$, $XY - 1$이 생성한 아이디얼의 축소 그뢰브너 기저도 이 두 식입니다.

실수 계수를 가진 다항식이 $I^{\mathbb{R}}$에 속하는지도 이것으로 판정합니다. 예컨대 $\sqrt{2}\,XY + Y^4$의 $XY$를 $X + Y^3$으로 지우면 $-\sqrt{2}\,Y^4 + Y^4$이고, $Y^4$을 $-1$로 바꾸면 나머지는 $\sqrt{2} - 1$입니다. $0$이 아니므로 속하지 않습니다.
:::

:::example[실수를 넣어도 공통 영점이 없는 세 식]
$f_1 = X^2 - 1$, $f_2 = XY - 1$, $f_3 = Y^2 - 2$는 $\mathbb{Q}[X, Y]$에서
$$
\begin{aligned}
1 = {}&-Y^2 f_1 \\
&+ (XY + 1) f_2 - f_3
\end{aligned}
$$
를 만족합니다. 전개하면 $X^2Y^2$, $XY$, $Y^2$이 모두 지워집니다. (5)의 (ii)에 의해 어느 체 $E$로 옮겨도 이 셋이 생성한 아이디얼은 $E[X, Y]$ 전체입니다. 그래서 $f_1^\iota$, $f_2^\iota$, $f_3^\iota$의 공통 영점은 어떤 $E$에도 없습니다. $Y^2 = 2$의 해가 유리수에는 없고 실수에는 있다는 것([[sqrt2-is-irrational|√2는 무리수이다]])은 이 연립방정식을 푸는 데 도움이 되지 않습니다.
:::

:::counterexample[유리수 계수에서 오지 않은 아이디얼]
$n = 1$이고 앞의 $\iota : \mathbb{Q} \to \mathbb{R}$에서 $K = (X_1 - \sqrt{2})\,Q$라 합시다. 축소 그뢰브너 기저의 (5)에 의해 $K$의 축소 그뢰브너 기저는 $\{X_1 - \sqrt{2}\}$이고 $\sqrt{2}$는 무리수이므로, (6)에 의해 $K = I^{\mathbb{R}}$인 $\mathbb{Q}[X_1]$의 아이디얼 $I$는 없습니다. $K$는 유리수 계수 다항식 $X_1^2 - 2$를 품지만 이것만으로는 $K$가 생성되지 않습니다.
:::

:::counterexample[체가 아닌 환에서 계수를 옮길 때]
$\iota$의 정의역이 체라는 가정을 빼면 (1)이 깨집니다. 정수환과 $\mathbb{Z}_2$([[ring-examples|환의 예]])에서 $\varphi : \mathbb{Z} \to \mathbb{Z}_2$, $\varphi(a) = [a]$는 $1$을 $1$로 보내는 환 준동형입니다(환 준동형의 (7)의 (i)). $f = 2X + Y \in \mathbb{Z}[X, Y]$의 선두 지수는 사전식 순서에서 $(1, 0)$이지만, $f^\varphi = Y$의 선두 지수는 $(0, 1)$입니다. $\varphi$가 단사가 아니라서 선두계수 $2$가 $0$이 되었습니다. 정수 계수 다항식의 계산을 법 $2$로 옮길 때에는 선두 지수가 그대로라고 말할 수 없습니다.
:::

## 확인 질문

:::check[$f, f_1, \dots, f_t \in P$이고 $f^\iota = a_1 f_1^\iota + \cdots + a_t f_t^\iota$인 $a_1, \dots, a_t \in Q$가 있으면, $f = b_1f_1 + \cdots + b_tf_t$인 $b_1, \dots, b_t \in P$도 있는가?]
있습니다. $I = f_1P + \cdots + f_tP$라 하면 가정은 $f^\iota \in I^E$라는 뜻이고, (5)의 (i)에 의해 $f \in I$입니다. $b_m^\iota = a_m$일 필요는 없습니다. 예컨대 $f_1 = f_2 = f$이면 $a_1 = \sqrt{2}$, $a_2 = 1 - \sqrt{2}$로도 쓸 수 있지만 $b_1 = 1$, $b_2 = 0$으로 충분합니다.
:::

:::check[$\{X_1^2 - 2\}$는 $\mathbb{Q}[X_1]$과 $\mathbb{R}[X_1]$ 양쪽에서 자기가 생성한 아이디얼의 축소 그뢰브너 기저이다. $\mathbb{R}$로 옮기면서 달라지는 것은 없는가?]
(1)–(5)에 적힌 것은 달라지지 않습니다. 그러나 다항식의 인수분해는 달라집니다. $\mathbb{R}[X_1]$에서는 $X_1^2 - 2 = (X_1 - \sqrt{2})(X_1 + \sqrt{2})$이고, 오른쪽의 두 인수는 유리수 계수 다항식을 옮긴 것이 아닙니다. 그뢰브너 기저가 그대로라고 해서 아이디얼의 모든 성질이 그대로인 것은 아닙니다.
:::
