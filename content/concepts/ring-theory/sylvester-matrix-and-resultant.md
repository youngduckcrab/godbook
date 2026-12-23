---
title: 실베스터 행렬과 종결식
title_en: Sylvester Matrix and Resultant
aliases: [종결식, 실베스터 행렬, 형식적 차수, resultant, Sylvester matrix, formal degree]
kind: definition
field: ring-theory
msc: ["13P15", "12D05", "15A15"]
level: undergrad
proof: full
summary: 두 다항식의 계수를 한 칸씩 밀어 가며 적은 정사각행렬을 실베스터 행렬, 그 행렬식을 종결식이라 한다. 행렬의 크기는 실제 차수가 아니라 미리 정한 형식적 차수로 정한다. 두 다항식을 바꾸거나 상수배하거나 한쪽의 배수를 더할 때, 계수를 환 준동형으로 옮길 때, 형식적 차수를 낮출 때 종결식이 어떻게 달라지는지를 증명한다.
requires: [function, mathematical-induction, ring, ring-homomorphism, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, matrix-over-a-ring, determinant-over-a-commutative-ring, determinant-function-over-a-commutative-ring, integers-modulo-n, ring-examples]
sources:
  - ref: mathlib4-polynomial-discriminant
    loc: "Mathlib/RingTheory/Polynomial/Resultant/Basic.lean:43–55 (sylvester), 71 (sylvester_map_map), 128–133 (resultant), 138 (resultant_map_map), 142–146 (resultant_zero_left_deg, resultant_C_zero_left), 150 (resultant_comm), 164–178 (resultant_zero_right_deg, resultant_C_zero_right, resultant_zero_right, resultant_zero_left), 234 (resultant_add_mul_right), 251 (resultant_add_mul_left), 258 (resultant_C_mul_right), 287 (resultant_C_mul_left), 292 (resultant_succ_left_deg), 334–348 (resultant_add_left_deg, resultant_add_right_deg, resultant_eq_zero_of_lt_lt), 585–602 (resultant_self, resultant_self_eq_zero)"
    checked: original
    note: "출처는 실베스터 행렬을 두 다항식과 'free variables, not necessarily equal to the actual degrees' 인 두 수 m, n 에 대하여 정하고 그 행렬식을 종결식이라 한다. 이 항목의 형식적 차수가 이 m, n 이다. 행렬을 적는 방식은 다르다. 출처의 행렬은 다항식의 계수를 낮은 차수부터 열에 적고 g 의 계수가 든 m 개의 열이 f 의 계수가 든 n 개의 열보다 앞이다. 이 항목은 높은 차수부터 행에 적고 f 의 행을 앞에 둔다. 두 다항식을 바꿀 때의 부호, 상수배, 한쪽의 배수 더하기, 형식적 차수를 하나 낮출 때의 부호는 출처의 정리와 같은 꼴이다. 출처는 m = n = 0 도 허락하여 그 종결식이 1 이고, 이 항목은 m + n 이 1 이상일 때만 정의한다. 확인 질문 '$\\mathfrak{R}_{m,m}(f, f)$는 얼마인가?'는 resultant_self_eq_zero 와 같은 내용이고, 출처는 형식적 차수를 f 의 실제 차수로 둔다. 증명은 행렬식의 행에 관한 성질만으로 이 사이트가 썼다."
  - ref: goel-patil-verma-nullstellensaetze
    loc: "2.8 Hilbert’s Nullstellensatz (HNS 1′: Classical Version) 의 증명 (p.9)"
    checked: original
    note: "출처는 영점정리의 증명 안에서 X_n 에 관한 두 다항식 f, g 의 종결식을 계수를 한 칸씩 밀어 적은 (d + r)차 행렬식으로 적는다(f 의 차수가 d, g 의 차수가 r). 낮은 차수의 계수부터 적으므로 이 항목의 행렬과 열의 순서가 거꾸로이다."
  - ref: stevens-early-proofs-nullstellensatz
    loc: "Appendix A. The resultant, 실베스터 행렬 S_{F,G} 와 R(F, G) 의 정의 (p.29–30), formal degree 를 정하는 문단 (p.30)"
    checked: original
    note: "출처는 유일 인수분해 정역 위의 두 동차식 F, G 의 계수를 높은 차수부터 적어 F 의 행 n 개 아래에 G 의 행 m 개를 놓은 행렬의 행렬식을 종결식이라 한다. 행의 순서와 계수를 적는 순서가 이 항목과 같다. 출처는 Y = 1 로 두어 한 변수 다항식으로 옮기면서 m 을 'the formal degree of the polynomial f' 라 부르고, 이 항목의 이름은 이것이다."
  - ref: stacks-project-algebra
    loc: "Étale ring maps 절, Example 00UA, algebra.tex:39650–39709 (2026-12-22 에 받은 파일의 줄)"
    checked: original
    note: "출처는 두 모닉 다항식 g, h 의 실베스터 행렬과 종결식을 예의 안에서 적는다. 계수를 높은 차수부터 행에 적는 것은 이 항목과 같고, h 의 행을 g 의 행보다 앞에 둔다. 두 다항식의 배수의 합을 만드는 선형사상의 행렬을 전치한 것이 이 행렬이라는 말도 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$R$가 단위원 $1$을 갖는 가환환([[ring|환]]의 뜻)이라 하자. 다항식환 $R[X]$, 계수 $\operatorname{coef}_i$, 상수 다항식과 읽는 약속은 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$는 [[degree-of-a-polynomial|다항식의 차수]], 계수를 준동형 $\varphi$로 옮긴 다항식 $f^\varphi$는 [[evaluation-homomorphism|대입 준동형]]의 것이다. $R^N$, $M_{N \times N}(R)$, 행, $e_k$는 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬식 $\det$는 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]의 것이다. 거듭제곱은 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이고 $c^0 = 1$이다.

**계수 행.** $N$이 자연수이고 $h \in R[X]$가 $0$이거나 차수가 $N - 1$ 이하라 하자. $k$번째 값이 $\operatorname{coef}_{N-k}(h)$인 $R^N$의 원소를 $\mathsf{c}_N(h)$로 쓴다. 곧
$$
\begin{aligned}
\mathsf{c}_N(h) = (&\operatorname{coef}_{N-1}(h),\ \dots, \\
&\operatorname{coef}_1(h),\ \operatorname{coef}_0(h))
\end{aligned}
$$
이고, 높은 차수의 계수부터 적은 것이다.

**설정.** $m$, $n$이 $0$ 이상인 정수이고 $N = m + n \ge 1$이라 하자. $f \in R[X]$는 $0$이거나 차수가 $m$ 이하, $g \in R[X]$는 $0$이거나 차수가 $n$ 이하라 하자. 이때 $m$을 $f$의, $n$을 $g$의 **형식적 차수**(formal degree)라 한다. 형식적 차수는 $f$, $g$와 함께 주는 수이고 실제 차수보다 커도 된다. $i \ge 0$이면 $a_i = \operatorname{coef}_i(f)$, $b_i = \operatorname{coef}_i(g)$로, $i < 0$이면 $a_i = b_i = 0$으로 쓴다.

**실베스터 행렬과 종결식.** $1 \le j \le n$이면 $j$번째 행이 $\mathsf{c}_N(X^{n-j}f)$이고, $1 \le i \le m$이면 $(n + i)$번째 행이 $\mathsf{c}_N(X^{m-i}g)$인 $M_{N \times N}(R)$의 원소를 $\operatorname{Sylv}_{m,n}(f, g)$로 쓰고 $f$와 $g$의 (형식적 차수 $m$, $n$에 관한) **실베스터 행렬**(Sylvester matrix)이라 한다. 위에서부터 $X^{n-1}f, \dots, Xf, f, X^{m-1}g, \dots, Xg, g$의 계수를 적은 것이다. 그 행렬식
$$
\mathfrak{R}_{m,n}(f, g) = \det \operatorname{Sylv}_{m,n}(f, g)
$$
를 $f$와 $g$의 **종결식**(resultant)이라 한다. $m = n = 0$일 때는 정의하지 않는다.

다음이 성립한다. $c \in R$이다.

1. (계수 행과 성분)
   - (i) $h$, $h'$이 각각 $0$이거나 차수가 $N - 1$ 이하이면 $\mathsf{c}_N(h + h') = \mathsf{c}_N(h) + \mathsf{c}_N(h')$, $\mathsf{c}_N(ch) = c\,\mathsf{c}_N(h)$이다. 모든 $w \in R^N$에 대하여 $w = \mathsf{c}_N(h)$이고 $0$이거나 차수가 $N - 1$ 이하인 $h \in R[X]$가 정확히 하나 있다.
   - (ii) $1 \le k \le N$이라 하자. $1 \le j \le n$이면 $\operatorname{Sylv}_{m,n}(f, g)$의 $(j, k)$ 성분은 $a_{m+j-k}$이고, $1 \le i \le m$이면 $(n + i, k)$ 성분은 $b_{n+i-k}$이다.
2. (작은 형식적 차수) $n = 0$이면 $\mathfrak{R}_{m,0}(f, g) = b_0^m$이고, $m = 0$이면 $\mathfrak{R}_{0,n}(f, g) = a_0^n$이다. $m = n = 1$이면 $\mathfrak{R}_{1,1}(f, g) = a_1b_0 - a_0b_1$이다.
3. (순서 바꾸기) $\mathfrak{R}_{n,m}(g, f) = (-1)^{mn}\, \mathfrak{R}_{m,n}(f, g)$이다.
4. (상수배) $\mathfrak{R}_{m,n}(cf, g) = c^n\, \mathfrak{R}_{m,n}(f, g)$이고 $\mathfrak{R}_{m,n}(f, cg) = c^m\, \mathfrak{R}_{m,n}(f, g)$이다.
5. (계수 옮기기) $S$가 단위원을 갖는 가환환이고 $\varphi : R \to S$가 $\varphi(1) = 1$인 [[ring-homomorphism|환 준동형]]이면 $\mathfrak{R}_{m,n}(f^\varphi, g^\varphi) = \varphi(\mathfrak{R}_{m,n}(f, g))$이다.
6. (형식적 차수 낮추기)
   - (i) $m \ge 1$, $m + n \ge 2$이고 $a_m = 0$이면 $\mathfrak{R}_{m,n}(f, g) = (-1)^n\, b_n\, \mathfrak{R}_{m-1,n}(f, g)$이다.
   - (ii) $n \ge 1$, $m + n \ge 2$이고 $b_n = 0$이면 $\mathfrak{R}_{m,n}(f, g) = a_m\, \mathfrak{R}_{m,n-1}(f, g)$이다.
   - (iii) $m \ge 1$, $n \ge 1$이고 $a_m = b_n = 0$이면 $\mathfrak{R}_{m,n}(f, g) = 0$이다. 또 $n \ge 1$이고 $f = 0$이거나, $m \ge 1$이고 $g = 0$이어도 $\mathfrak{R}_{m,n}(f, g) = 0$이다.
7. (한쪽의 배수 더하기) $h \in R[X]$라 하자.
   - (i) $h = 0$이거나, $m \le n$이고 $\deg h \le n - m$이면 $\mathfrak{R}_{m,n}(f, g + hf) = \mathfrak{R}_{m,n}(f, g)$이다.
   - (ii) $h = 0$이거나, $n \le m$이고 $\deg h \le m - n$이면 $\mathfrak{R}_{m,n}(f + hg, g) = \mathfrak{R}_{m,n}(f, g)$이다.
:::

:::english
Let $R$ be a commutative ring with identity $1$. The polynomial ring $R[X]$, coefficients $\operatorname{coef}_i$, constant polynomials, the degree $\deg$, the polynomial $f^\varphi$ obtained by applying a homomorphism $\varphi$ to the coefficients, $R^N$, $M_{N \times N}(R)$, rows, $e_k$, the determinant $\det$ and powers (with $c^0 = 1$) are those of the corresponding entries.

**Coefficient rows.** Let $N$ be a natural number and let $h \in R[X]$ be zero or of degree at most $N - 1$. The element of $R^N$ whose $k$th value is $\operatorname{coef}_{N-k}(h)$ is written $\mathsf{c}_N(h)$. That is,
$$
\begin{aligned}
\mathsf{c}_N(h) = (&\operatorname{coef}_{N-1}(h),\ \dots, \\
&\operatorname{coef}_1(h),\ \operatorname{coef}_0(h)),
\end{aligned}
$$
the coefficients listed from the highest degree.

**Setting.** Let $m$, $n$ be integers $\ge 0$ with $N = m + n \ge 1$. Let $f \in R[X]$ be zero or of degree at most $m$, and $g \in R[X]$ zero or of degree at most $n$. We then call $m$ the **formal degree** of $f$ and $n$ that of $g$. Formal degrees are numbers given together with $f$ and $g$ and may exceed the actual degrees. Write $a_i = \operatorname{coef}_i(f)$, $b_i = \operatorname{coef}_i(g)$ for $i \ge 0$ and $a_i = b_i = 0$ for $i < 0$.

**Sylvester matrix and resultant.** The element of $M_{N \times N}(R)$ whose $j$th row is $\mathsf{c}_N(X^{n-j}f)$ for $1 \le j \le n$ and whose $(n + i)$th row is $\mathsf{c}_N(X^{m-i}g)$ for $1 \le i \le m$ is written $\operatorname{Sylv}_{m,n}(f, g)$ and called the **Sylvester matrix** of $f$ and $g$ (with respect to the formal degrees $m$, $n$). From top to bottom it lists the coefficients of $X^{n-1}f, \dots, Xf, f, X^{m-1}g, \dots, Xg, g$. Its determinant
$$
\mathfrak{R}_{m,n}(f, g) = \det \operatorname{Sylv}_{m,n}(f, g)
$$
is called the **resultant** of $f$ and $g$. It is not defined for $m = n = 0$.

The following hold. Here $c \in R$.

1. (Coefficient rows and entries)
   - (i) If $h$, $h'$ are each zero or of degree at most $N - 1$, then $\mathsf{c}_N(h + h') = \mathsf{c}_N(h) + \mathsf{c}_N(h')$ and $\mathsf{c}_N(ch) = c\,\mathsf{c}_N(h)$. For every $w \in R^N$ there is exactly one $h \in R[X]$, zero or of degree at most $N - 1$, with $w = \mathsf{c}_N(h)$.
   - (ii) Let $1 \le k \le N$. For $1 \le j \le n$ the $(j, k)$ entry of $\operatorname{Sylv}_{m,n}(f, g)$ is $a_{m+j-k}$, and for $1 \le i \le m$ the $(n + i, k)$ entry is $b_{n+i-k}$.
2. (Small formal degrees) If $n = 0$, then $\mathfrak{R}_{m,0}(f, g) = b_0^m$; if $m = 0$, then $\mathfrak{R}_{0,n}(f, g) = a_0^n$. If $m = n = 1$, then $\mathfrak{R}_{1,1}(f, g) = a_1b_0 - a_0b_1$.
3. (Interchange) $\mathfrak{R}_{n,m}(g, f) = (-1)^{mn}\, \mathfrak{R}_{m,n}(f, g)$.
4. (Constant multiples) $\mathfrak{R}_{m,n}(cf, g) = c^n\, \mathfrak{R}_{m,n}(f, g)$ and $\mathfrak{R}_{m,n}(f, cg) = c^m\, \mathfrak{R}_{m,n}(f, g)$.
5. (Mapping coefficients) If $S$ is a commutative ring with identity and $\varphi : R \to S$ is a ring homomorphism with $\varphi(1) = 1$, then $\mathfrak{R}_{m,n}(f^\varphi, g^\varphi) = \varphi(\mathfrak{R}_{m,n}(f, g))$.
6. (Lowering formal degrees)
   - (i) If $m \ge 1$, $m + n \ge 2$ and $a_m = 0$, then $\mathfrak{R}_{m,n}(f, g) = (-1)^n\, b_n\, \mathfrak{R}_{m-1,n}(f, g)$.
   - (ii) If $n \ge 1$, $m + n \ge 2$ and $b_n = 0$, then $\mathfrak{R}_{m,n}(f, g) = a_m\, \mathfrak{R}_{m,n-1}(f, g)$.
   - (iii) If $m \ge 1$, $n \ge 1$ and $a_m = b_n = 0$, then $\mathfrak{R}_{m,n}(f, g) = 0$. Also $\mathfrak{R}_{m,n}(f, g) = 0$ if $n \ge 1$ and $f = 0$, or if $m \ge 1$ and $g = 0$.
7. (Adding a multiple of the other) Let $h \in R[X]$.
   - (i) If $h = 0$, or $m \le n$ and $\deg h \le n - m$, then $\mathfrak{R}_{m,n}(f, g + hf) = \mathfrak{R}_{m,n}(f, g)$.
   - (ii) If $h = 0$, or $n \le m$ and $\deg h \le m - n$, then $\mathfrak{R}_{m,n}(f + hg, g) = \mathfrak{R}_{m,n}(f, g)$.
:::

## 직관

두 다항식 $f$, $g$가 주어졌을 때 $uf + vg$ 꼴의 다항식을 만들어 봅시다. $u$의 차수를 $n - 1$ 이하, $v$의 차수를 $m - 1$ 이하로 제한하면 $uf + vg$의 차수는 $m + n - 1$ 이하입니다. 정해야 할 계수는 $u$에서 $n$개, $v$에서 $m$개이고, 결과의 계수도 $m + n$개입니다. 미지수와 식의 개수가 같은 일차 문제이고, 그 계수를 적은 정사각행렬이 실베스터 행렬입니다. 행 하나하나가 $X^{n-j}f$나 $X^{m-i}g$이고, 행의 일차결합이 $uf + vg$입니다. 그 행렬식인 종결식은 이 일차 문제가 늘 풀리는지를 알려 주는 원소입니다. 계수가 체의 원소이면 종결식이 $0$이 아닌 것이 늘 풀린다는 것과 같습니다.

행렬의 크기를 실제 차수가 아니라 따로 정한 $m$, $n$으로 두는 까닭은 (5)에 있습니다. 계수를 준동형으로 옮기면, 예컨대 계수에 들어 있는 문자에 수를 넣으면, 최고차계수가 $0$이 되어 차수가 떨어질 수 있습니다. 크기를 그대로 두면 먼저 옮기고 종결식을 구하든 종결식을 구하고 옮기든 같습니다. 차수가 떨어진 만큼 행렬을 줄이고 싶을 때 치러야 할 값을 (6)이 말해 줍니다.

## 증명

:::idea
모두 행렬의 행을 바꾸거나 더하는 계산이다. (3)은 이웃한 행을 $mn$번 맞바꾸고, (6)은 첫째 열에 성분이 하나만 남는 것을 쓰고, (7)은 $f$의 행들의 일차결합을 $g$의 행에 더한다.
:::

:::hint
$a_m = 0$이면 실베스터 행렬의 첫째 열에서 $0$이 아닐 수 있는 성분은 어디에 있나요?
:::

:::hint
$X^{m-i}hf$를 $X^{n-1}f, \dots, Xf, f$의 일차결합으로 쓰려면 $X^{m-i}h$의 차수가 얼마 이하여야 하나요?
:::

:::proof
"행렬식 함수"는 [[determinant-function-over-a-commutative-ring|가환환 위의 행렬식 함수]]를, "행렬식"은 [[determinant-over-a-commutative-ring|가환환 위의 행렬식]]을 뜻하고 그 번호로 인용한다. 행렬식 함수의 (4)에 의해 그 (1)과 (2)를 $\det$에 쓸 수 있다. $X^{n-j}f$($1 \le j \le n$)와 $X^{m-i}g$($1 \le i \le m$)는 $0$이거나 차수가 $N - 1$ 이하이므로 실베스터 행렬이 정해진다.

**1의 증명.** (i) 앞의 두 등식은 $\operatorname{coef}_{N-k}(h + h') = \operatorname{coef}_{N-k}(h) + \operatorname{coef}_{N-k}(h')$과 $\operatorname{coef}_{N-k}(ch) = c\operatorname{coef}_{N-k}(h)$(다항식환의 (3)의 (iii))에서 나온다. $w = (w_1, \dots, w_N)$이면 다항식환의 (5)의 (i), (iii)에 의해 $h = \sum_{l=0}^{N-1} w_{N-l} X^l$이 $w = \mathsf{c}_N(h)$이고 $0$이거나 차수가 $N - 1$ 이하인 하나뿐인 다항식이다.

(ii) $(j, k)$ 성분은 $\operatorname{coef}_{N-k}(X^{n-j}f)$이다. 다항식환의 (4)의 (ii)에 의해 이것은 $N - k \ge n - j$이면 $\operatorname{coef}_{N-k-n+j}(f) = a_{m+j-k}$이고, $N - k < n - j$이면 $0$이다. 뒤의 경우 $m + j - k < 0$이므로 역시 $a_{m+j-k} = 0$과 같다. $(n + i, k)$ 성분도 같은 계산이다.

**2의 증명.** $n = 0$이면 $N = m \ge 1$이고 $g$는 상수 다항식 $b_0$이다. (1)의 (ii)에 의해 $(i, k)$ 성분은 $b_{i-k}$이고, $i \ne k$이면 $0$이므로($i > k$이면 $g$의 차수가 $0$이거나 $g = 0$이기 때문이다) 행렬은 $b_0I_m$이다. 행렬식 함수의 (5)의 (ii)에 의해 그 행렬식은 $b_0^m$이다. $m = 0$이면 같은 까닭으로 행렬이 $a_0I_n$이다. $m = n = 1$이면 첫째 행이 $(a_1, a_0)$, 둘째 행이 $(b_1, b_0)$이므로 행렬식의 (3)에 의해 $a_1b_0 - b_1a_0$이다.

**3의 증명.** $\operatorname{Sylv}_{m,n}(f, g)$의 행은 차례로 $f$의 행 $n$개와 $g$의 행 $m$개이다. $g$의 첫 행을 바로 위의 행과 $n$번 맞바꾸면 맨 위로 올라가고 나머지 행의 순서는 그대로이다. 다음으로 $g$의 둘째 행을 $n$번 맞바꾸어 둘째 자리로 올린다. $g$의 행 $m$개에 차례로 이렇게 하면 모두 $mn$번의 맞바꿈으로 $g$의 행 $m$개 뒤에 $f$의 행 $n$개가 오는 행렬 $\operatorname{Sylv}_{n,m}(g, f)$를 얻는다. 맞바꿈 한 번마다 행렬식의 부호가 바뀌므로(행렬식 함수의 (2)의 (i)) 등식을 얻는다. $m = 0$이나 $n = 0$이면 두 행렬이 같다.

**4의 증명.** $\operatorname{Sylv}_{m,n}(cf, g)$는 $\operatorname{Sylv}_{m,n}(f, g)$의 처음 $n$개의 행을 각각 $c$배한 것이다. 행렬식 함수의 (1)의 (ii)를 $n$번 쓴다. 둘째 등식은 나머지 $m$개의 행에 같은 일을 한다.

**5의 증명.** $f^\varphi$는 $0$이거나 차수가 $m$ 이하이고 $g^\varphi$는 $0$이거나 차수가 $n$ 이하이다. (1)의 (ii)에 의해 $\operatorname{Sylv}_{m,n}(f^\varphi, g^\varphi)$는 $\operatorname{Sylv}_{m,n}(f, g)$를 성분마다 $\varphi$로 옮긴 행렬이다($\varphi(0) = 0$). 행렬식의 (4)에 의해 결론을 얻는다.

**6의 증명.** (i) $A = \operatorname{Sylv}_{m,n}(f, g)$의 첫째 열은 (1)의 (ii)에 의해 $1 \le j \le n$에서 $a_{m+j-1}$, $1 \le i \le m$에서 $b_{n+i-1}$이다. $a_m = 0$이고 $f$, $g$는 형식적 차수보다 큰 차수의 계수가 $0$이므로, 첫째 열의 성분은 $(n + 1)$번째 행의 $b_n$을 빼고 모두 $0$이다. $(n + 1)$번째 행을 바로 위의 행과 $n$번 맞바꾸어 맨 위로 올린 행렬을 $A'$이라 하면 $\det A' = (-1)^n \det A$이고, 행렬식 함수의 (5)의 (i)에 의해 $\det A' = b_n \det A'^{(1,1)}$이다. $A'^{(1,1)}$은 $A$에서 $(n + 1)$번째 행과 첫째 열을 지운 것이고, 그 행은 차례로 $X^{n-1}f, \dots, f, X^{m-2}g, \dots, g$의 계수를 $X^{N-2}$의 것부터 적은 것이다. 이 다항식들은 $0$이거나 차수가 $N - 2$ 이하이므로($a_m = 0$이라 $f$는 $0$이거나 차수가 $m - 1$ 이하이다) $A'^{(1,1)} = \operatorname{Sylv}_{m-1,n}(f, g)$이다. $(-1)^n(-1)^n = 1$이므로 $\det A = (-1)^n b_n\, \mathfrak{R}_{m-1,n}(f, g)$이다.

(ii) (3)과 (i)에 의해
$$
\begin{aligned}
&\mathfrak{R}_{m,n}(f, g) \\
&\quad = (-1)^{mn}\, \mathfrak{R}_{n,m}(g, f) \\
&\quad = (-1)^{mn}(-1)^m a_m\, \mathfrak{R}_{n-1,m}(g, f) \\
&\quad = (-1)^{e} a_m\, \mathfrak{R}_{m,n-1}(f, g)
\end{aligned}
$$
이고 $e = mn + m + m(n - 1) = 2mn$은 짝수이다.

(iii) $m, n \ge 1$이면 $m + n \ge 2$이므로 첫 문장은 (i)에서 $b_n = 0$으로 둔 것이다. $n \ge 1$이고 $f = 0$이면 첫째 행의 값이 모두 $0$이고, $m \ge 1$이고 $g = 0$이면 마지막 행의 값이 모두 $0$이다. 행렬식 함수의 (1)의 (i)에 의해 행렬식은 $0$이다.

**7의 증명.** (i) $h = 0$이면 보일 것이 없다. $h \ne 0$이고 $m \le n$, $\deg h \le n - m$이라 하자. $hf$는 $0$이거나 차수가 $n$ 이하이므로 $g + hf$의 형식적 차수를 $n$으로 둘 수 있다. $m = 0$이면 (2)에 의해 두 쪽이 모두 $a_0^n$이다. $m \ge 1$이라 하자. $1 \le i \le m$에서 $X^{m-i}h$는 차수가 $m - i + n - m = n - i$ 이하이므로 $n - 1$ 이하이다. 따라서
$$
\begin{aligned}
&X^{m-i}(g + hf) = X^{m-i}g \\
&\quad + \sum_{j=1}^{n} \operatorname{coef}_{n-j}(X^{m-i}h)\, X^{n-j}f
\end{aligned}
$$
이고, (1)의 (i)에 의해 $\operatorname{Sylv}_{m,n}(f, g + hf)$의 $(n + i)$번째 행은 $\operatorname{Sylv}_{m,n}(f, g)$의 $(n + i)$번째 행에 처음 $n$개의 행의 일차결합을 더한 것이다. $i = 1, \dots, m$에 차례로 행렬식 함수의 (2)의 (ii)를 쓰면 두 행렬식이 같다.

(ii) (3)에 의해 $\mathfrak{R}_{m,n}(f + hg, g) = (-1)^{mn}\, \mathfrak{R}_{n,m}(g, f + hg)$이고, (i)에 의해 이것은 $(-1)^{mn}\, \mathfrak{R}_{n,m}(g, f) = \mathfrak{R}_{m,n}(f, g)$이다.
:::

:::remark[다른 책의 배열과 이름]
계수를 낮은 차수부터 적거나, 행 대신 열에 적거나, $g$의 행을 먼저 적는 책도 있습니다. 배열에 따라 부호가 달라질 수 있으므로 다른 책의 식과 비교할 때는 $\mathfrak{R}_{1,1}(f, g) = a_1b_0 - a_0b_1$의 부호를 먼저 맞추어 봅니다. 종결식을 $\operatorname{Res}$로 쓰는 책이 많지만, 이 사이트에서 $\operatorname{Res}$는 정칙함수의 유수입니다.
:::

## 예시와 반례

:::example[이차식과 일차식]
$\mathbb{Z}[X]$에서 $f = X^2 - 3X + 2$, $g = X - 3$이고 $m = 2$, $n = 1$이라 합시다. 행은 $f$, $Xg$, $g$의 계수입니다.
$$
\begin{aligned}
&\mathfrak{R}_{2,1}(f, g) \\
&\quad = \det \begin{pmatrix} 1 & -3 & 2 \\ 1 & -3 & 0 \\ 0 & 1 & -3 \end{pmatrix} \\
&\quad = 9 - 7 = 2
\end{aligned}
$$
첫째 열로 전개했습니다. $f = (X - 1)(X - 2)$의 근 $1$, $2$를 $g$에 넣은 값 $-2$, $-1$의 곱도 $2$입니다. $g$를 $X - 2$로 바꾸면 행렬식은 $0$이 됩니다.
:::

:::example[계수를 법 3으로 줄이기]
$f = 2X + 1$, $g = 3X + 1 \in \mathbb{Z}[X]$이고 형식적 차수가 모두 $1$이면 $\mathfrak{R}_{1,1}(f, g) = 2 - 3 = -1$입니다. 계수를 [[integers-modulo-n|법 3의 정수]]로 옮기면 $g$는 상수 다항식 $[1]$이 되어 차수가 떨어집니다. 형식적 차수를 $1$로 그대로 두면
$$
\begin{aligned}
&\mathfrak{R}_{1,1}([2]X + [1], [1]) \\
&\quad = [2][1] - [1][0] = [2] = [-1]
\end{aligned}
$$
이어서 (5)와 맞습니다. 떨어진 차수에 맞추어 $\mathfrak{R}_{1,0}$을 구하면 (2)에 의해 $[1]$이고, $[-1]$과 다릅니다.
:::

:::counterexample[형식적 차수를 둘 다 크게 잡은 경우]
$\mathbb{Q}[X]$에서 $f = X$, $g = X - 1$이라 합시다. 실제 차수로 구하면 $\mathfrak{R}_{1,1}(f, g) = 1 \cdot (-1) - 0 \cdot 1 = -1$입니다. 그런데 $\mathfrak{R}_{2,2}(f, g) = 0$입니다. 두 다항식의 $X^2$의 계수가 모두 $0$이기 때문입니다((6)의 (iii)). 종결식이 $0$이라는 것만으로는 $f$와 $g$에 공통근이 있다고 할 수 없고, 형식적 차수의 계수가 둘 다 $0$인 경우를 따로 보아야 합니다.
:::

## 확인 질문

:::check[$\mathfrak{R}_{1,2}(X, X - 1)$과 $\mathfrak{R}_{2,1}(X, X - 1)$은 같은가?]
다릅니다. (6)의 (ii)에 의해 $\mathfrak{R}_{1,2}(X, X - 1) = 1 \cdot \mathfrak{R}_{1,1}(X, X - 1) = -1$이고, (6)의 (i)에 의해 $\mathfrak{R}_{2,1}(X, X - 1) = (-1)^1 \cdot 1 \cdot \mathfrak{R}_{1,1}(X, X - 1) = 1$입니다. 아래첨자를 빼고 "$X$와 $X - 1$의 종결식"이라고만 하면 어느 값인지 정해지지 않습니다.
:::

:::check[$\mathfrak{R}_{m,m}(f, f)$는 얼마인가?]
$m \ge 1$이면 $0$입니다. $X^{m-1}f, \dots, f$의 행이 두 번씩 나오므로 같은 두 행이 있습니다. (7)의 (i)에서 $g = f$, $h = -1$로 두고 (6)의 (iii)을 써도 됩니다. $m = 0$이면 정의하지 않습니다.
:::
