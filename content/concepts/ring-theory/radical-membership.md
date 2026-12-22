---
title: 근기에 속하는지 판정하기
title_en: Radical Membership
aliases: [근기에 속하는지 판정하기, 라비노비치의 논법, 라비노비치 기법, radical membership, Rabinowitsch trick]
kind: theorem
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 다항식의 어떤 거듭제곱이 아이디얼에 드는지를, 부정원을 하나 더한 다항식환의 아이디얼이 1 을 품는지로 바꾸는 라비노비치의 논법을 아무 체 위에서 증명한다. 1 을 만드는 식에서 거듭제곱의 지수를 읽는 법과 그뢰브너 기저로 판정하는 법도 함께 다룬다.
requires: [set, function, injective-surjective-bijective, ring, field, integral-domain, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, noetherian-ring, field-of-fractions, finite-products-in-a-commutative-ring, degree-of-a-polynomial, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, properties-of-polynomial-rings-in-several-variables, monomial-order, groebner-basis, algebraic-set, vanishing-ideal, radical-of-an-ideal]
proof: full
sources:
  - ref: stevens-early-proofs-nullstellensatz
    loc: "2 From Noether to Noether 의 끝에 놓인 Figure 1 과 3 Rabinowitsch' paper 의 첫 문단 (p.13)"
    checked: original
    note: "Figure 1 은 라비노비치의 1929년 글을 영어로 옮긴 것이다. 새 변수 x₀ 와 x₀f − 1 을 더하고, 1 을 만든 식에 x₀ = 1/f 을 넣은 뒤 분모를 없애는 논법이 거기 있다. 거기서는 대수적으로 닫힌 체에서 공통 영점을 거쳐 거듭제곱에 이르고, 이 항목은 공통 영점을 거치지 않는 부분을 (3), (4)로, 공통 영점에 관한 부분을 (2)로 나누어 적는다. (2)와 (3)은 아무 체에서 성립한다. '역사와 맥락'은 같은 쪽과 12쪽을 근거로 한다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.10 Theorem 의 증명 가운데 (1) ⇒ (2) 와 그 뒤의 Remark (p.11–12)"
    checked: original
    note: "출처는 1 − X_{n+1}f 를 쓰고, 이 항목도 그 부호를 따른다. 출처의 'clearing the denominator' 를 이 항목은 분수체로 가는 대입 준동형과 지수 m 으로 풀어 적는다. (3)의 ⇒ 방향에 쓰는 등비합의 식은 출처의 이 증명에는 나오지 않는다."
  - ref: bigatti-et-al-solving-polynomial-systems
    loc: "1.4 Polynomial System Solving, Remark 1.24 (p.18)"
    checked: original
    note: "1 이 아이디얼에 드는지를 그뢰브너 기저에 상수가 있는지로 읽는다고 적은 곳이다. (5)는 이것을 아이디얼 J 에 쓴 것이다."
  - ref: zhang-multiloop-integral-reduction
    loc: "2.4.1 Basic facts of algebraic geometry in affine space I, Definition 2.9 (p.24)"
    checked: original
    note: "근기의 정의. 그 앞의 문단은 I 가 (x − 1)² 으로 생성될 때 x − 1 의 제곱이 I 에 든다는 예를 든다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n$이 $0$ 이상인 정수이고 $F$가 [[field|체]]라 하자. $P = F[X_1, \dots, X_n]$과 $Q = F[X_1, \dots, X_{n+1}]$은 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이고, $\varepsilon : P \to Q$는 $h$를 $h(X_1, \dots, X_n) \in Q$로 보내는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (3)의 준동형이다(그 항목의 $n$이 $n + 1$인 경우). $X_{n+1}$에 대한 차수 $\deg_{n+1}$은 그 항목의 (6)의 것이다. 근기 $\operatorname{rad} I$는 [[radical-of-an-ideal|아이디얼의 근기]], 공통 영점 $\mathbf{Z}$는 [[algebraic-set|대수적 집합]], $\operatorname{Van}$은 [[vanishing-ideal|점집합의 소멸 아이디얼]]의 것이다.

$I$가 $P$의 [[ideal|아이디얼]]이고 $f \in P$라 하자. $P$는 뇌터 환이므로 $I = g_1P + \cdots + g_sP$인 정수 $s \ge 0$과 $P$의 원소의 열 $g_1, \dots, g_s$가 있다. 그런 열로 $Q$의 [[ideal-generated-by-finitely-many-elements|아이디얼]]
$$
\begin{aligned}
J = {} &\varepsilon(g_1)Q + \cdots + \varepsilon(g_s)Q \\
&+ (1 - X_{n+1}\varepsilon(f))Q
\end{aligned}
$$
를 만든다. 다음이 성립한다.

1. (생성원에 무관하다) $J$는 모든 $h \in I$의 $\varepsilon(h)$와 $1 - X_{n+1}\varepsilon(f)$를 품는 $Q$의 아이디얼이고, 그런 모든 아이디얼에 포함된다. 따라서 $J$는 $I$와 $f$만으로 정해진다.
2. (공통 영점) $a \in F^n$, $t \in F$일 때 $(a_1, \dots, a_n, t) \in \mathbf{Z}(J)$인 것은 정확히 $a \in \mathbf{Z}(I)$이고 $t f(a) = 1$일 때이다. 따라서 $\mathbf{Z}(J) = \emptyset$인 것은 정확히 $f \in \operatorname{Van}(\mathbf{Z}(I))$일 때이다.
3. (판정) $f \in \operatorname{rad} I$인 것은 정확히 $1 \in J$일 때, 곧 $J = Q$일 때이다.
4. (지수 읽기) $m \ge 1$이 정수라 하자.
   - (i) $h_1, \dots, h_s, h \in Q$가
     $$
     \begin{aligned}
     1 = {} &\varepsilon(g_1)h_1 + \cdots + \varepsilon(g_s)h_s \\
     &+ (1 - X_{n+1}\varepsilon(f))h
     \end{aligned}
     $$
     를 만족하고, 모든 $i$에서 $h_i = 0$이거나 $\deg_{n+1} h_i \le m$이면 $f^m \in I$이다.
   - (ii) 거꾸로 $u_1, \dots, u_s \in P$이고 $f^m = g_1u_1 + \cdots + g_su_s$이면, $h_i = X_{n+1}^m\varepsilon(u_i)$와 $h = \sum_{k=0}^{m-1} (X_{n+1}\varepsilon(f))^k$가 (i)의 등식을 만족한다.
5. (그뢰브너 기저로 판정하기) $\mathbb{Z}_{\ge 0}^{n+1}$ 위의 [[monomial-order|단항식 순서]]를 하나 정해 두고, $(q_1, \dots, q_r)$이 이 순서에 관한 $J$의 [[groebner-basis|그뢰브너 기저]]라 하자. $f \in \operatorname{rad} I$인 것은 정확히 $q_1, \dots, q_r$ 가운데 $0$이 아닌 상수 다항식이 있을 때이다.
:::

:::english
Let $n$ be an integer with $n \ge 0$ and let $F$ be a field. Let $P = F[X_1, \dots, X_n]$ and $Q = F[X_1, \dots, X_{n+1}]$ be the polynomial rings in several variables, and let $\varepsilon : P \to Q$ be the homomorphism of (3) of the item on separating one indeterminate, which sends $h$ to $h(X_1, \dots, X_n) \in Q$ (the case where the $n$ of that item is $n + 1$). The degree $\deg_{n+1}$ in $X_{n+1}$ is that of (6) of that item. The radical $\operatorname{rad} I$ is that of the item on the radical of an ideal, the sets of common zeros $\mathbf{Z}$ are those of the item on algebraic sets, and $\operatorname{Van}$ is that of the item on vanishing ideals.

Let $I$ be an ideal of $P$ and $f \in P$. Since $P$ is a Noetherian ring, there are an integer $s \ge 0$ and a sequence $g_1, \dots, g_s$ of elements of $P$ with $I = g_1P + \cdots + g_sP$. From such a sequence form the ideal
$$
\begin{aligned}
J = {} &\varepsilon(g_1)Q + \cdots + \varepsilon(g_s)Q \\
&+ (1 - X_{n+1}\varepsilon(f))Q
\end{aligned}
$$
of $Q$. Then the following hold.

1. (Independence of the generators) $J$ is an ideal of $Q$ containing $\varepsilon(h)$ for all $h \in I$ and $1 - X_{n+1}\varepsilon(f)$, and it is contained in every such ideal. Hence $J$ is determined by $I$ and $f$ alone.
2. (Common zeros) For $a \in F^n$ and $t \in F$, $(a_1, \dots, a_n, t) \in \mathbf{Z}(J)$ if and only if $a \in \mathbf{Z}(I)$ and $t f(a) = 1$. Hence $\mathbf{Z}(J) = \emptyset$ if and only if $f \in \operatorname{Van}(\mathbf{Z}(I))$.
3. (The criterion) $f \in \operatorname{rad} I$ if and only if $1 \in J$, that is, $J = Q$.
4. (Reading off the exponent) Let $m \ge 1$ be an integer.
   - (i) If $h_1, \dots, h_s, h \in Q$ satisfy
     $$
     \begin{aligned}
     1 = {} &\varepsilon(g_1)h_1 + \cdots + \varepsilon(g_s)h_s \\
     &+ (1 - X_{n+1}\varepsilon(f))h
     \end{aligned}
     $$
     and $h_i = 0$ or $\deg_{n+1} h_i \le m$ for all $i$, then $f^m \in I$.
   - (ii) Conversely, if $u_1, \dots, u_s \in P$ and $f^m = g_1u_1 + \cdots + g_su_s$, then $h_i = X_{n+1}^m\varepsilon(u_i)$ and $h = \sum_{k=0}^{m-1} (X_{n+1}\varepsilon(f))^k$ satisfy the equation in (i).
5. (The criterion through a Gröbner basis) Fix a monomial order on $\mathbb{Z}_{\ge 0}^{n+1}$ and let $(q_1, \dots, q_r)$ be a Gröbner basis of $J$ with respect to this order. Then $f \in \operatorname{rad} I$ if and only if there is a nonzero constant polynomial among $q_1, \dots, q_r$.
:::

## 직관

$f$의 어떤 거듭제곱이 $I$에 드는지 알고 싶다고 합시다. $f, f^2, f^3, \dots$을 차례로 넣어 보면, 드는 경우에는 언젠가 찾지만 들지 않는 경우에는 끝나지 않습니다. 이 항목은 이 물음을 한 번에 답할 수 있는 물음으로 바꿉니다.

바꾸는 방법은 새 부정원 $X_{n+1}$과 식 $1 - X_{n+1}f$를 더하는 것입니다. 이 식이 $0$이 되려면 $X_{n+1}$이 $f$의 역수여야 하므로, $f$가 $0$인 점은 더 이상 해가 될 수 없습니다. "신분증 번호를 적으시오"라는 칸을 하나 더하면 번호가 없는 사람은 서류를 낼 수 없게 되는 것과 비슷합니다. 새 부정원은 $f$가 $0$이 아니라는 조건을 등식 하나로 적는 칸입니다.

(2)는 점에 관한 말이고 (3)은 다항식에 관한 말입니다. 둘은 서로 다른 말이고, 아무 체에서나 이어지지는 않습니다. (3)의 증명에는 점이 나오지 않습니다. $1$을 만든 식에 $X_{n+1} = 1/f$를 넣으면 마지막 항이 사라지고, 분모에 남은 $f$의 거듭제곱을 곱해 없애면 $f^m$을 $g_1, \dots, g_s$로 쓴 식이 됩니다.

## 증명

:::idea
(3)의 한 방향은 등비합으로 $1$을 직접 만든다. 다른 방향은 $X_{n+1}$ 자리에 $f$의 역수를 넣는 대입 준동형 $Q \to \operatorname{Frac} P$를 쓴다. 이 준동형은 $1 - X_{n+1}\varepsilon(f)$를 $0$으로 보낸다. $f^m$을 곱하면 모든 것이 $P$의 상으로 돌아오고, $P$가 분수체에 단사로 들어가므로 $P$ 안의 등식을 얻는다.
:::

:::hint
$X_{n+1}$의 자리에 무엇을 넣으면 $1 - X_{n+1}\varepsilon(f)$가 $0$이 될까요? 그것은 어느 환의 원소일까요?
:::

:::hint
$f = 0$이면 그 원소가 없습니다. 이 경우에 (3)은 왜 따로 볼 것도 없을까요?
:::

:::proof
$\varepsilon$은 $1$을 $1$로 보내는 단사인 환 준동형이고, 상수 다항식 $c$를 $c$로, $X_k$를 $X_k$로 보낸다([[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (1)의 (i)와 [[substitution-in-several-variables|여러 변수의 대입 준동형]]의 (8)의 (i)). $y = X_{n+1}$로 줄여 쓴다. $P$가 뇌터 환이고 정역이라는 것은 [[properties-of-polynomial-rings-in-several-variables|여러 변수의 다항식환이 물려받는 성질]]의 (5)이고, 뇌터 환의 모든 아이디얼은 유한생성이다([[noetherian-ring|뇌터 환]]의 정의).

**1의 증명.** $h \in I$이면 $h = g_1u_1 + \cdots + g_su_s$인 $u_i \in P$가 있고 $\varepsilon(h) = \sum_{i=1}^{s} \varepsilon(g_i)\varepsilon(u_i) \in J$이다. $1 - y\varepsilon(f) \in J$는 정의에서 나온다. $J'$이 이 원소들을 모두 품는 $Q$의 아이디얼이면 $J$의 생성원을 모두 품으므로 $J \subseteq J'$이다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (1)).

**2의 증명.** $b = (a_1, \dots, a_n, t)$라 하자. $\mathbf{Z}(J)$는 $J$의 생성원들의 공통 영점의 집합이다([[algebraic-set|대수적 집합]]의 (2)). 부정원 하나 떼어 내기의 (1)의 (iii)에 의해 $\varepsilon(g_i)(b) = g_i(a)$이고 $\varepsilon(f)(b) = f(a)$이다. 따라서 $b \in \mathbf{Z}(J)$인 것은 정확히 모든 $i$에서 $g_i(a) = 0$이고 $1 - tf(a) = 0$일 때이다. 앞의 조건은 $a \in \mathbf{Z}(I)$라는 말이다.

$F^{n+1}$의 모든 원소는 이런 $b$ 꼴이다. 그러므로 $\mathbf{Z}(J) \ne \emptyset$인 것은 정확히 $tf(a) = 1$인 $a \in \mathbf{Z}(I)$와 $t \in F$가 있을 때이다. $F$가 체이므로 그런 $t$가 있는 것은 정확히 $f(a) \ne 0$일 때이다. 곧 $\mathbf{Z}(J) = \emptyset$인 것은 정확히 모든 $a \in \mathbf{Z}(I)$에서 $f(a) = 0$일 때이다.

**4의 증명.** (ii) $w = y\varepsilon(f)$라 하자. [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i)에 의해 $(w - 1)h = w^m - 1$, 곧 $(1 - w)h = 1 - w^m$이다. 한편 $w^m = y^m\varepsilon(f^m) = \sum_{i=1}^{s} \varepsilon(g_i)\,y^m\varepsilon(u_i)$이다. 두 등식을 더하면 $1 = \sum_{i=1}^{s} \varepsilon(g_i)h_i + (1 - w)h$이다.

(i) $f = 0$이면 $m \ge 1$이므로 $f^m = 0 \in I$이다. $f \ne 0$이라 하자. $K = \operatorname{Frac} P$가 $P$의 [[field-of-fractions|분수체]]이고 $\iota : P \to K$가 그 항목의 (5)의 단사 준동형 $\iota_P$라 하자. $\iota(f) \ne 0$이므로 $K$에 $\iota(f)^{-1}$이 있다.

(가) *대입.* $\varphi : F \to K$를 $\varphi(c) = \iota(c)$로 정한다($c$는 상수 다항식으로 읽는다). $\varphi$는 $1$을 $1$로 보내는 환 준동형이다. $K$의 원소의 길이 $n + 1$인 열
$$
\begin{aligned}
z = (&\iota(X_1), \dots, \iota(X_n), \\
&\iota(f)^{-1})
\end{aligned}
$$
에 대하여 $\psi : Q \to K$를 $\psi(q) = q^{\varphi}(z)$로 정한다. 여러 변수의 대입 준동형의 (4)에 의해 $\psi$는 $1$을 $1$로 보내는 환 준동형이고, 상수 다항식 $c$를 $\iota(c)$로, $k \le n$일 때 $X_k$를 $\iota(X_k)$로, $y$를 $\iota(f)^{-1}$로 보낸다.

(나) *$\psi \circ \varepsilon = \iota$.* 두 함수 모두 $1$을 $1$로 보내는 환 준동형 $P \to K$이고, 모든 상수 다항식과 $X_1, \dots, X_n$에서 값이 같다. 여러 변수의 대입 준동형의 (6)에 의해 둘은 같다. 따라서
$$
\begin{aligned}
&\psi(1 - y\varepsilon(f)) \\
&\quad = 1 - \iota(f)^{-1}\iota(f) = 0
\end{aligned}
$$
이고, (i)의 등식을 $\psi$로 보내면 $1 = \sum_{i=1}^{s} \iota(g_i)\psi(h_i)$이다.

(다) *분모 없애기.* 각 $i$마다 $\iota(f)^m\psi(h_i) = \iota(v_i)$인 $v_i \in P$를 식으로 정한다. $h_i = 0$이면 $v_i = 0$이다. $h_i \ne 0$이면 $\deg_{n+1} h_i \le m$이므로, $b_{i,j} = \operatorname{coef}_j(\operatorname{sep} h_i) \in P$에 대하여 $h_i = \sum_{j=0}^{m} \varepsilon(b_{i,j})y^j$이다(부정원 하나 떼어 내기의 (6)의 (ii), [[degree-of-a-polynomial|다항식의 차수]]의 (1), 부정원 하나 떼어 내기의 (3)). (나)에 의해
$$
\begin{aligned}
&\iota(f)^m\psi(h_i) \\
&\quad = \sum_{j=0}^{m} \iota(b_{i,j})\,\iota(f)^{m-j} \\
&\quad = \iota\Bigl(\sum_{j=0}^{m} b_{i,j}f^{m-j}\Bigr)
\end{aligned}
$$
이다. 괄호 안의 원소를 $v_i$로 둔다.

(라) *끝맺기.* (나)의 마지막 등식에 $\iota(f)^m$을 곱하면 $\iota(f^m) = \sum_{i=1}^{s} \iota(g_i)\iota(v_i) = \iota\bigl(\sum_{i=1}^{s} g_iv_i\bigr)$이다. $\iota$가 단사이므로 $f^m = \sum_{i=1}^{s} g_iv_i \in I$이다.

**3의 증명.** $f \in \operatorname{rad} I$이면 $f^m \in I$인 $m \ge 1$이 있고, $f^m = g_1u_1 + \cdots + g_su_s$인 $u_i$를 (4)의 (ii)에 쓰면 $1 \in J$이다. 거꾸로 $1 \in J$이면 (4)의 (i)의 등식을 만족하는 $h_1, \dots, h_s, h \in Q$가 있다. $1$과, $0$이 아닌 $h_i$들의 $\deg_{n+1} h_i$ 가운데 가장 큰 수를 $m$이라 하면 (4)의 (i)에 의해 $f^m \in I$이다. $1 \in J$인 것은 정확히 $J = Q$일 때이다([[ideal|아이디얼]]의 (4)).

**5의 증명.** $f \in \operatorname{rad} I$이면 (3)에 의해 $J = Q$이고, $Q$의 그뢰브너 기저에는 $0$이 아닌 상수 다항식이 있다([[groebner-basis|그뢰브너 기저]]의 (6)의 (ii)). 거꾸로 $q_i$가 $0$이 아닌 상수 다항식이면 $q_i \in J$는 $Q$의 가역원이므로 $1 \in J$이고, (3)에 의해 $f \in \operatorname{rad} I$이다.
:::

## 예시와 반례

:::example[$X^2 + Y^2$과 $XY$로 생성한 아이디얼과 $X + Y$]
$P = F[X, Y]$, $I = (X^2 + Y^2)P + XYP$, $f = X + Y$이고 $Q$의 셋째 부정원을 $Z$로 씁시다. $f$는 $I$의 원소가 아닙니다. $I$의 원소에는 전체 차수가 $1$인 항이 없기 때문입니다. $f^2 = (X^2 + Y^2) + 2XY$이므로 $f^2 \in I$이고, (4)의 (ii)가 주는 식은
$$
\begin{aligned}
1 = {} &(X^2 + Y^2)\,Z^2 + XY \cdot 2Z^2 \\
&+ \bigl(1 - Z(X + Y)\bigr) \\
&\quad \cdot \bigl(1 + Z(X + Y)\bigr)
\end{aligned}
$$
입니다. 뒤의 곱이 $1 - Z^2(X + Y)^2$이므로 바로 확인됩니다. 거꾸로 이 식만 주어졌다면, 앞의 두 계수의 $Z$에 대한 차수가 $2$ 이하라는 것에서 (4)의 (i)로 $f^2 \in I$를 읽습니다.
:::

:::example[$XY$로 생성한 아이디얼과 $X$]
$I = XYP$, $f = X$이면 $J = XYQ + (1 - ZX)Q$입니다. $(1, 0, 1)$이 두 생성원의 공통 영점이므로 $1 \notin J$이고, (3)에 의해 $X$의 어떤 거듭제곱도 $I$에 들지 않습니다. $J$에는 $Y$도 들어 있습니다. $Y = Z \cdot XY + (1 - ZX)Y$이기 때문입니다. $X \ne 0$인 곳에서는 $xy = 0$이 $y = 0$과 같은 말이라는 것을 식으로 적은 것입니다.
:::

:::counterexample[$\mathbb{R}$ 위에서 $\mathbf{Z}(J) = \emptyset$이지만 $1 \notin J$인 $X^2 + Y^2$]
$P = \mathbb{R}[X, Y]$, $I = (X^2 + Y^2)P$, $f = X$라 합시다. $\mathbf{Z}(I) = \{(0, 0)\}$이고 $f$는 여기서 $0$이므로 (2)에 의해 $\mathbf{Z}(J) = \emptyset$입니다. 그러나 $m \ge 1$일 때 $X^m = (X^2 + Y^2)h$인 $h \in P$는 없습니다. 그런 $h$는 $0$이 아니고, 오른쪽의 $Y$에 대한 차수는 $2$ 이상인데 왼쪽의 것은 $0$이기 때문입니다. 따라서 $f \notin \operatorname{rad} I$이고 (3)에 의해 $1 \notin J$입니다. 공통 영점이 없다는 것만 보고 (3)을 쓸 수는 없습니다.
:::

## 역사와 맥락

이 논법은 라비노비치(J. L. Rabinowitsch)가 1929년에 발표한 짧은 글에서 나왔습니다. 스티븐스(Jan Stevens)의 글에 실린 영어 번역에 따르면 본문은 13줄이고, 새 변수 $x_0$과 식 $x_0f - 1$을 더한 다음 $x_0$에 $1/f$을 넣습니다. 스티븐스는 이 글이 *Mathematische Annalen*에 실리게 된 데에 뇌터(Emmy Noether)의 역할이 있었을 것이라고 추측합니다.

## 확인 질문

:::check[$I = (X^2 + Y^2)P + XYP$일 때 $X$도 $\operatorname{rad} I$에 속하는가?]
속합니다. $X^3 = X(X^2 + Y^2) - Y \cdot XY \in I$입니다. $X$와 $Y$의 자리를 바꾸면 $Y^3 \in I$도 얻습니다.
:::

:::check[$f = 0$이면 $J$는 무엇이고, (3)은 무엇을 말하는가?]
생성원 $1 - X_{n+1} \cdot 0$이 $1$이므로 $J = Q$입니다. $0 \in \operatorname{rad} I$는 언제나 참이므로 (3)의 두 조건이 모두 참입니다.
:::

:::check[$I = \{0\}$이고 $f \ne 0$이면 $1 \in J$인가?]
아닙니다. $P$는 정역이므로 $f$의 거듭제곱은 $0$이 아니고 $f \notin \operatorname{rad} \{0\}$입니다. (3)에 의해 $1 \notin J$입니다. 직접 보아도 $J = (1 - X_{n+1}\varepsilon(f))Q$의 $0$이 아닌 원소는 $X_{n+1}$에 대한 차수가 $1$ 이상입니다.
:::
