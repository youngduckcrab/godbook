---
title: 모닉 다항식이 있을 때 영점의 연장
title_en: Extending Common Zeros in the Presence of a Monic Polynomial
aliases: [영점의 연장, 모닉 다항식이 있을 때 영점의 연장, 확장 보조정리, extension of zeros, extension lemma]
kind: lemma
field: ring-theory
msc: ["13", "14"]
level: undergrad
summary: 다항식환의 아이디얼에서 마지막 부정원이 나타나지 않는 원소들의 공통 영점 a 를 잡고 나머지 자리에 a 를 넣은 한 변수 다항식들의 아이디얼을 본다. 아이디얼에 마지막 부정원에 대하여 모닉인 원소가 있으면 이 한 변수 아이디얼이 전체가 아니라는 것을 나눗셈과 소거로 증명하고, 모닉이라는 가정을 뺄 수 없음을 보인다.
requires: [set, subset, function, image-and-preimage, mathematical-induction, ring, field, integral-domain, ring-homomorphism, ideal, ideal-generated-by-finitely-many-elements, finite-sums-in-a-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, division-algorithm-for-polynomials, polynomial-ring-in-several-variables, substitution-in-several-variables, separating-one-indeterminate, algebraic-set]
proof: full
sources:
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.8 Hilbert's Nullstellensatz (HNS 1′: Classical Version) 의 증명 속 주장 (∗) (p.9)"
    checked: original
    note: "진술의 근거이다. 출처는 대수적으로 닫힌 체 위에서, 진아이디얼 𝔞 와 𝔞 ∩ K[X₁, …, X_{n−1}] 의 공통 영점 a′ 에 대하여 {f(a′₁, …, a′_{n−1}, X_n) | f ∈ 𝔞} 가 K[X_n] 의 'non-unit ideal'임을 주장 (∗)로 두고, 증명 안에서 𝔞 가 X_n 에 대하여 모닉인 g 를 품는다고 가정해도 된다고 한다(좌표를 기울이는 보조정리 2.9 를 쓴다). 이 항목은 모닉인 g 가 있다는 것을 가정에 넣고 아무 체에서 진술한다. 출처는 f 와 g 의 종결식(실베스터 행렬의 행렬식)이 𝔞 에 들고 a′ 에서 값이 1 이라는 것으로 모순을 얻는다. 이 항목은 종결식과 행렬식 대신 X^j f 를 g 로 나눈 나머지의 계수들을 하나씩 소거한다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "4 Kronecker's elimination theory, Proposition 4.2 뒤의 헨첼트의 소거를 설명하는 문단 (p.15–16), Example 4.3 의 끝 (p.16), Remark 4.4 (p.16–17)"
    checked: original
    note: "출처가 설명하는 헨첼트의 소거는 차수가 r 인 모닉 꼴의 F 로 x₁^j F_i (0 ≤ j < r) 를 나눈 나머지들의 계수 행렬을 만들고 그 r 차 소행렬식으로 x₁ 이 없는 원소를 얻는다. 이 항목의 (3)의 증명은 f 하나에 대하여 같은 나머지들을 만들고, 소행렬식 대신 e 에 대한 귀납으로 같은 구실을 하는 원소를 만든다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$F$가 [[field|체]]이고 $n$이 자연수이며 $P = F[X_1, \dots, X_n]$, $B = F[X_1, \dots, X_{n-1}]$이 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 단사 준동형 $\varepsilon : B \to P$, 한 변수 다항식 $f(a, \cdot) \in F[X]$, $\deg_n$, "$X_n$에 대하여 모닉"은 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (3) 앞의 문단과 (5), (6)의 것이다. 곧 $\varepsilon$은 $B$의 다항식을 $X_n$이 나타나지 않는 $P$의 다항식으로 읽는 것이고, $f(a, \cdot)$은 $f$의 앞 $n - 1$개 부정원에 $a$를 넣은 것이다. 공통 영점 $\mathbf{Z}$는 [[algebraic-set|대수적 집합]]의 것이다.

$I$가 $P$의 [[ideal|아이디얼]]이고 $a \in F^{n-1}$일 때
$$
\begin{aligned}
I_B &= \{b \in B : \varepsilon(b) \in I\}, \\
I_a &= \{f(a, \cdot) : f \in I\} \subseteq F[X]
\end{aligned}
$$
로 쓴다. 다음이 성립한다.

1. (두 아이디얼) $I_B$는 $B$의 아이디얼이고 $I_a$는 $F[X]$의 아이디얼이다. $I$가 진아이디얼이면 $I_B$도 진아이디얼이다.
2. (영점과의 관계) $t \in F$에 대하여, $(a_1, \dots, a_{n-1}, t) \in \mathbf{Z}(I)$인 것은 정확히 모든 $h \in I_a$에서 $h(t) = 0$일 때이다. 이런 $t$가 있으면 $a \in \mathbf{Z}(I_B)$이다.
3. (영점의 연장) $I$가 $X_n$에 대하여 모닉인 $g$를 품고 $a \in \mathbf{Z}(I_B)$라 하자. 그러면 $I_a$는 $F[X]$의 진아이디얼이고, 차수가 $\deg_n g$인 모닉 다항식 $g(a, \cdot)$을 품는다. 따라서 $I_a \ne \{0\}$이고 $\deg_n g \ge 1$이다.
4. (모닉이라는 가정) $n \ge 2$이고 $I = (X_1X_n - 1)P$이며 $a_1 = 0$이라 하자. 그러면 $I_B = \{0\}$이므로 $a \in \mathbf{Z}(I_B)$이지만 $I_a = F[X]$이다. 곧 (3)에서 $I$가 $X_n$에 대하여 모닉인 다항식을 품는다는 가정을 뺄 수 없다.
:::

:::english
Let $F$ be a field, let $n$ be a positive integer, and let $P = F[X_1, \dots, X_n]$ and $B = F[X_1, \dots, X_{n-1}]$ be the polynomial rings in several variables. The injective homomorphism $\varepsilon : B \to P$, the one-variable polynomial $f(a, \cdot) \in F[X]$, $\deg_n$ and "monic in $X_n$" are those of the paragraph before (3) and of (5) and (6) of the item on separating one indeterminate. Thus $\varepsilon$ reads a polynomial of $B$ as a polynomial of $P$ in which $X_n$ does not occur, and $f(a, \cdot)$ is obtained from $f$ by putting $a$ into the first $n - 1$ indeterminates. The sets of common zeros $\mathbf{Z}$ are those of the item on algebraic sets.

For an ideal $I$ of $P$ and $a \in F^{n-1}$ we write
$$
\begin{aligned}
I_B &= \{b \in B : \varepsilon(b) \in I\}, \\
I_a &= \{f(a, \cdot) : f \in I\} \subseteq F[X].
\end{aligned}
$$
The following hold.

1. (Two ideals) $I_B$ is an ideal of $B$ and $I_a$ is an ideal of $F[X]$. If $I$ is a proper ideal, then so is $I_B$.
2. (Relation to zeros) For $t \in F$, we have $(a_1, \dots, a_{n-1}, t) \in \mathbf{Z}(I)$ if and only if $h(t) = 0$ for all $h \in I_a$. If there is such a $t$, then $a \in \mathbf{Z}(I_B)$.
3. (Extending zeros) Suppose that $I$ contains a polynomial $g$ that is monic in $X_n$ and that $a \in \mathbf{Z}(I_B)$. Then $I_a$ is a proper ideal of $F[X]$, and it contains the monic polynomial $g(a, \cdot)$ of degree $\deg_n g$. Hence $I_a \ne \{0\}$ and $\deg_n g \ge 1$.
4. (The assumption on monic polynomials) Let $n \ge 2$, $I = (X_1X_n - 1)P$ and $a_1 = 0$. Then $I_B = \{0\}$, so $a \in \mathbf{Z}(I_B)$, but $I_a = F[X]$. Thus in (3) the assumption that $I$ contains a polynomial monic in $X_n$ cannot be dropped.
:::

## 직관

연립방정식을 풀 때 $X_n$을 없앤 식들을 먼저 풀어 앞의 좌표 $a$를 얻고, 그것을 원래 식에 넣어 마지막 좌표 $t$를 찾습니다. $I_B$가 $X_n$을 없앤 식들이고, $I_a$가 $a$를 넣은 뒤 남는 한 변수의 식들입니다. 조각 그림을 아래층부터 맞추어 올라가는 것과 같습니다. 문제는 아래층을 맞추었는데 위층에 놓을 조각이 없는 경우입니다.

$XY = 1$에서 $Y$를 없앤 식은 $0 = 0$뿐이라 $x = 0$도 아래층의 답입니다. 그런데 $x = 0$을 넣으면 $0 = 1$이 남습니다. $x$가 $0$에 가까워지면 $y = 1/x$의 크기가 한없이 커져 해가 달아난 것입니다. 식 가운데 $Y^e + \cdots$처럼 $Y$의 가장 높은 거듭제곱의 계수가 $1$인 것이 있으면 이런 일이 생기지 않습니다. $a$를 넣어도 그 식은 차수가 $e$인 채로 남아 있습니다.

$I_a$가 $F[X]$ 전체가 아니라는 것을 보일 때 모닉이라는 가정은 두 번 쓰입니다. 하나는 계수가 $B$에 있는 다항식을 $g$로 나눌 수 있게 하는 것이고, 또 하나는 $a$를 넣은 $g(a, \cdot)$의 차수가 그대로 $e$여서 나머지가 하나로 정해지는 것입니다.

## 증명

:::idea
$I_a$가 $F[X]$ 전체라면 $f(a, \cdot) = 1$인 $f \in I$가 있다. $f, X_nf, \dots, X_n^{e-1}f$를 $g$로 나눈 나머지의 계수를 늘어놓으면 $B$의 원소의 $e$행 $e$열의 표가 되고, 이 표에 $a$를 넣으면 대각선만 $1$이고 나머지는 $0$이 된다. 연립일차방정식을 풀 때처럼 $X_n^{e-1}, \dots, X_n$을 차례로 소거하면, $a$에서의 값이 $1$인 $I_B$의 원소가 남는다. 이것은 $a$가 $I_B$의 공통 영점이라는 것과 어긋난다.
:::

:::hint
나머지에 $a$를 넣은 것은 $X^jf(a, \cdot) = X^j$을 $g(a, \cdot)$으로 나눈 나머지입니다. $j < e$이면 그것은 $X^j$ 자신입니다.
:::

:::hint
$2$행 $2$열이면 표의 행이 $(b_{00}, b_{01})$, $(b_{10}, b_{11})$이고, 첫 행의 $b_{11}$배에서 둘째 행의 $b_{01}$배를 빼면 $X_n$이 사라집니다. 이때 남는 값에 $a$를 넣어 보세요.
:::

:::proof
**쓰는 사실.** "떼어 내기의 (k)"는 [[separating-one-indeterminate|부정원 하나 떼어 내기]]의 (k)이다. $\varepsilon : B \to P$는 $1$을 $1$로 보내는 환 준동형이다(떼어 내기의 (1)의 (i)). $f$에 $f(a, \cdot)$을 대응시키는 함수 $P \to F[X]$는 $1$을 $1$로 보내는 전사인 환 준동형이고, $X_n$을 $X$로 보내며, $b \in B$이면 $\varepsilon(b)(a, \cdot)$은 상수 다항식 $b(a)$이다(떼어 내기의 (5)의 (i)).

**1의 증명.** $0 \in I_B$이고, $b, c \in I_B$, $u \in B$이면 $\varepsilon(b - c) = \varepsilon(b) - \varepsilon(c) \in I$, $\varepsilon(ub) = \varepsilon(u)\varepsilon(b) \in I$이므로 $I_B$는 아이디얼이다([[ideal|아이디얼]]의 (1)). $I_a$는 전사인 환 준동형에 의한 아이디얼의 상이므로 아이디얼이다([[ideal-generated-by-finitely-many-elements|유한 개의 원소로 생성한 아이디얼]]의 (6)의 (i)). $1 \in I_B$이면 $1 = \varepsilon(1) \in I$이다. 따라서 $I$가 진아이디얼이면 $I_B$도 진아이디얼이다(아이디얼의 (4)).

**2의 증명.** $f(a, \cdot)$에 $t$를 대입한 값은 $f(a_1, \dots, a_{n-1}, t)$이다(떼어 내기의 (5)의 (ii)). 첫 문장은 여기서 나온다. 이런 $t$가 있고 $b \in I_B$이면, $\varepsilon(b)(a, \cdot) \in I_a$는 상수 다항식 $b(a)$이므로 $t$에서의 값 $b(a)$가 $0$이다. 곧 $a \in \mathbf{Z}(I_B)$이다.

**소거 보조 사실.** $e$가 자연수이고, $0 \le j, k \le e - 1$인 모든 $j$, $k$에서 $b_{jk} \in B$가, 모든 $k$에서 $v_k \in P$가 정해져 있으며, 모든 $j$에서
$$
\sum_{k=0}^{e-1} \varepsilon(b_{jk})\, v_k \in I
$$
이고, $j = k$이면 $b_{jk}(a) = 1$, $j \ne k$이면 $b_{jk}(a) = 0$이라 하자. 그러면 $\varepsilon(d)\, v_0 \in I$이고 $d(a) = 1$인 $d \in B$가 있다.

$e$에 대한 [[mathematical-induction|귀납법]]으로 보인다. $e = 1$이면 $d = b_{00}$이다. $e \ge 2$이고 $e - 1$일 때 성립한다고 하자. $l = e - 1$로 쓰고 $0 \le j, k \le l - 1$에서
$$
c_{jk} = b_{ll}b_{jk} - b_{jl}b_{lk} \in B
$$
라 하자. $j \le l - 1$일 때 $j$번 줄의 식에 $\varepsilon(b_{ll})$을 곱한 것에서 $l$번 줄의 식에 $\varepsilon(b_{jl})$을 곱한 것을 뺀 원소는 $I$에 속한다. 여기서 $v_k$에 곱해진 계수는 $k \le l - 1$이면 $\varepsilon(c_{jk})$이고, $k = l$이면 $\varepsilon(b_{ll}b_{jl} - b_{jl}b_{ll}) = 0$이다. 따라서 $\sum_{k=0}^{l-1} \varepsilon(c_{jk})\, v_k \in I$이다. 또 $j \ne l$이므로 $b_{jl}(a) = 0$이고, $b_{ll}(a) = 1$이므로 $c_{jk}(a) = b_{jk}(a)$이다. 그러므로 $c_{jk}$와 $v_0, \dots, v_{l-1}$에 귀납 가정을 쓸 수 있고, 원하는 $d$를 얻는다.

**3의 증명.** $e = \deg_n g$라 하자. $g(a, \cdot) \in I_a$는 차수가 $e$인 모닉 다항식이므로(떼어 내기의 (6)의 (iv)) $I_a \ne \{0\}$이다.

$e = 0$이라면 $X_n$에 대하여 모닉이라는 정의에서 $g$의 받침은 $\mathbf{0}$ 하나이고 그 계수는 $1$이다. 곧 $g = 1$이다. 그러면 $1 \in I$이고 $1 \in I_B$인데 $1(a) = 1 \ne 0$이므로 $a \in \mathbf{Z}(I_B)$와 어긋난다. 그러므로 $e \ge 1$이다.

이제 $I_a = F[X]$라 가정하고 모순을 이끌어 낸다. $f(a, \cdot) = 1$인 $f \in I$가 있다.

(가) *나머지의 표를 만든다.* 떼어 내기의 (3)의 환 동형사상 $\operatorname{sep} : P \to B[X]$에 의한 상 $\operatorname{sep} g$는 차수가 $e$인 모닉 다항식이다(떼어 내기의 (6)의 (ii)). $0 \le j \le e - 1$일 때 $B[X]$에서 $X^j \operatorname{sep} f$를 $\operatorname{sep} g$로 나눈다([[division-algorithm-for-polynomials|다항식의 나눗셈 정리]]의 (1)). 나머지는 $0$이거나 차수가 $e$보다 작으므로 $\sum_{k=0}^{e-1} b_{jk}X^k$($b_{jk} \in B$) 꼴이다. $\operatorname{sep}$의 역함수로 $P$에 옮기면, 떼어 내기의 (3)에 의해 어떤 $q_j \in P$에 대하여
$$
\begin{aligned}
X_n^j f &= q_j\, g \\
&\quad + \sum_{k=0}^{e-1} \varepsilon(b_{jk})\, X_n^k
\end{aligned}
$$
이다. $f$와 $g$가 $I$에 속하므로 $\sum_{k=0}^{e-1} \varepsilon(b_{jk})\, X_n^k \in I$이다.

(나) *표에 $a$를 넣는다.* 위의 등식의 두 변을 $f$에 $f(a, \cdot)$을 대응시키는 준동형으로 보내면 $F[X]$에서
$$
\begin{aligned}
X^j &= q_j(a, \cdot)\, g(a, \cdot) \\
&\quad + \sum_{k=0}^{e-1} b_{jk}(a)\, X^k
\end{aligned}
$$
이다. $g(a, \cdot)$은 차수가 $e$인 모닉이므로 이것은 $X^j$을 $g(a, \cdot)$으로 나눈 식이다. 한편 $j < e$이므로 $X^j = 0 \cdot g(a, \cdot) + X^j$도 그런 식이다. 나머지는 하나뿐이므로(나눗셈 정리의 (1)) $\sum_{k=0}^{e-1} b_{jk}(a)\, X^k = X^j$이다. 계수를 비교하면 $j = k$일 때 $b_{jk}(a) = 1$이고 $j \ne k$일 때 $b_{jk}(a) = 0$이다.

(다) *소거한다.* (가)와 (나)에 의해 $v_k = X_n^k$로 두고 소거 보조 사실을 쓸 수 있다. $v_0 = 1$이므로 $\varepsilon(d) \in I$이고 $d(a) = 1$인 $d \in B$가 있다. 그러면 $d \in I_B$이고 $d(a) \ne 0$이므로 $a \in \mathbf{Z}(I_B)$와 어긋난다. 따라서 $I_a \ne F[X]$이다.

**4의 증명.** $b \in I_B$이고 $b \ne 0$이라 하자. $\varepsilon$이 단사이므로 $\varepsilon(b) \ne 0$이고, $\varepsilon(b) = (X_1X_n - 1)h$인 $h \in P$, $h \ne 0$이 있다. $F$는 [[integral-domain|정역]]이므로 떼어 내기의 (6)의 (i)에 의해 $\deg_n \varepsilon(b) = 1 + \deg_n h \ge 1$이다. 그런데 $\varepsilon(b)$에는 $X_n$이 나타나지 않으므로 $\deg_n \varepsilon(b) = 0$이다. 모순이므로 $I_B = \{0\}$이다. $f = X_1X_n - 1 \in I$에 대하여 $f(a, \cdot) = a_1X - 1 = -1$이므로 $I_a$는 $-1$을 품고, $1 = (-1)(-1) \in I_a$이므로 $I_a = F[X]$이다.
:::

## 예시와 반례

:::example[소거가 만드는 원소를 $e = 2$에서 계산하기]
$P = \mathbb{Q}[X, Y]$에서 $g = Y^2 - X$, $f = XY + 1$이라 하고 $I = fP + gP$라 합시다. 떼어 내는 부정원은 $Y$이고 $g$는 $Y$에 대하여 차수가 $2$인 모닉입니다. $a = 0$을 넣으면 $f(0, \cdot) = 1$입니다. 나머지의 표는 $f = 1 + XY$에서 $(1, X)$이고, $Yf = XY^2 + Y = Xg + X^2 + Y$에서 $(X^2, 1)$입니다. $a = 0$을 넣으면 $(1, 0)$, $(0, 1)$입니다. 소거로 얻는 원소는 $d = 1 \cdot 1 - X \cdot X^2 = 1 - X^3$입니다. 실제로 $(1 - XY)f = 1 - X^2Y^2 = 1 - X^3 - X^2g$이므로 $1 - X^3 \in I$입니다. $d(0) = 1 \ne 0$이므로 $0$은 $I_B$의 공통 영점이 아니고, (3)의 가정이 깨져 있습니다. 직접 풀어도 $x = 0$이면 $y = 0$인데 $xy + 1 = 1$입니다.
:::

:::example[원과 쌍곡선에서 앞 좌표를 연장하기]
$P = \mathbb{C}[X, Y]$, $I = (X^2 + Y^2 - 1)P + (XY - 1)P$라 합시다. $g = X^2 + Y^2 - 1$은 $Y$에 대하여 모닉입니다. $X^2g - (XY + 1)(XY - 1) = X^4 - X^2 + 1$이므로 $X^4 - X^2 + 1 \in I$입니다. 이제 $a^4 - a^2 + 1 = 0$인 복소수 $a$를 잡습니다. $a \ne 0$이고, $I_a$는 $aX - 1$과 $X^2 + a^2 - 1$로 생성됩니다. $X = 1/a$에서 둘째 식의 값은 $(1 + a^4 - a^2)/a^2 = 0$입니다. 그러므로 $I_a$의 모든 원소는 $1/a$에서 $0$이고, $(a, 1/a)$가 $I$의 공통 영점입니다. $I_a$는 $aX - 1$을 품으므로 다른 $t$는 없습니다.
:::

:::counterexample[진아이디얼이지만 근이 없는 $I_a$]
$P = \mathbb{R}[X, Y]$, $I = (Y^2 + 1)P$라 합시다. $Y^2 + 1$은 $Y$에 대하여 모닉이고, $I$의 $0$이 아닌 원소는 $Y$에 대한 차수가 $2$ 이상이므로 $I_B = \{0\}$입니다. 모든 실수 $a$에서 $I_a = (X^2 + 1)\mathbb{R}[X]$는 (3)의 말대로 진아이디얼이지만, $X^2 + 1$은 실수인 근을 갖지 않으므로 $(a, t) \in \mathbf{Z}(I)$인 $t$는 없습니다. (3)은 $I_a$가 전체가 아니라는 데까지만 말합니다. 거기서 $t$를 얻는 데에는 $I_a$의 생성원이 $F$ 안에 근을 갖는다는 것이 더 필요합니다.
:::

## 확인 질문

:::check[$P = \mathbb{C}[X, Y]$, $I = (Y^2 - X)P$이면 $a \in \mathbb{C}$를 연장하는 $t$는 몇 개인가?]
$I_a = (X^2 - a)\mathbb{C}[X]$이므로 $t^2 = a$인 $t$를 셉니다. $a = 0$이면 $t = 0$ 하나이고, $a \ne 0$이면 둘입니다. (3)은 연장이 하나뿐이라고 말하지 않습니다.
:::

:::check[$n = 1$이면 (3)은 무슨 말인가?]
$B$의 원소는 상수뿐이고 $a$는 빈 열입니다. $a \in \mathbf{Z}(I_B)$는 $I_B$에 $0$이 아닌 상수가 없다는 것, 곧 $I$가 진아이디얼이라는 것입니다. $I_a$는 $I$의 원소를 부정원 $X$로 고쳐 쓴 것이므로, (3)은 "$I$가 진아이디얼이면 $I_a$도 진아이디얼"이라는 말이 됩니다.
:::
