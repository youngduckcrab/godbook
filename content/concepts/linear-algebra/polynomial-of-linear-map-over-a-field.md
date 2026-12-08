---
title: 체 위의 선형사상에 다항식 대입
title_en: Polynomials of Linear Maps over a Field
aliases: [체 위의 다항식 대입, 체 위의 선형사상의 거듭제곱, 체 위의 최소다항식, 체 위의 소멸 아이디얼, polynomial of a linear map over a field, minimal polynomial over a field, annihilating ideal over a field]
kind: definition
field: linear-algebra
msc: ["15A04", "15A54"]
level: undergrad
summary: 체 F 위의 벡터공간 V 에서 V 로의 선형사상 T 와 F 위의 정사각행렬 A 의 거듭제곱을 재귀로 정의하고, F 계수 다항식 f 에 T 와 A 를 대입한 f(T), f(A) 를 계수와 거듭제곱의 일차결합으로 정의한다. 합·스칼라배·곱의 보존, 교환, 나누어떨어짐, 선형사상으로 옮기기와 기저에 관한 행렬, 닮은 행렬을 증명하고, 대입하면 영이 되는 다항식 전체의 아이디얼과 유한차원에서의 최소다항식을 케일리–해밀턴 정리 없이 정의한다. 실수 체에서는 선형대수 4 의 것과 같다.
requires: [function-composition, inverse-function, mathematical-induction, well-ordering-principle, even-and-odd, recursion-theorem, group-homomorphism, ring, ring-examples, field, finite-integral-domain-is-a-field, finite-sums-in-a-ring, rearranging-finite-sums-in-a-ring, finite-products-in-a-commutative-ring, polynomial-ring, degree-of-a-polynomial, evaluation-homomorphism, ideal, principal-ideal-domain, algebraic-element-and-minimal-polynomial, vector-space, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, invertible-matrix-over-a-field, power-of-linear-map, polynomial-of-linear-map, minimal-polynomial-of-linear-map]
sources:
  - ref: macdonald-modern-algebra
    loc: "Canonical Forms 장, Rational Canonical Form 절의 Making Transformations into Modules 소절, Definition 'Endomorphisms and Linear Operators'(def-endomorphism), source/main.ptx:17670–17680; Proposition '$F[x]$-modules'(prop-fx-modules)와 증명, source/main.ptx:17688–17716; Corollary 'Endomorphisms Given by Matrix Multiplication'(cor-end-matrix), source/main.ptx:17722–17737; Definition '$F[x]$-Module $V_g$'(def-fx-module-vg), source/main.ptx:17751–17760"
    checked: original
    note: "출처 prop-fx-modules 의 증명(main.ptx:17707–17713)은 체 F 위의 벡터공간 V 와 선형 연산자 T 에 대하여 f(x) 에 f(T) 를 대응시키는 대입 준동형 F[x] → End_F(V) 를 쓰고, 예로 f(x) = x^2 + 5 이면 f(T) = T ∘ T + 5·id_V 라고 적는다. 대입이 환 준동형이라는 것은 증명 없이 쓴다. 같은 증명이 근거로 드는 'Remark 3.17' 은 원문에서 가리키는 곳을 찾을 수 있는 번호가 아니다. def-fx-module-vg(main.ptx:17755–17758)는 거듭제곱을 g^{∘n} 으로 적어 (c_n x^n + ⋯ + c_0)v = c_n g^{∘n}(v) + ⋯ + c_1 g(v) + c_0 v 로 정한다. 이 항목은 L(V, V) 를 환으로 보지 않고, 거듭제곱을 재귀 정리로 정의하고 대입 f(T) 를 계수와 거듭제곱의 일차결합으로 정의한 뒤, 곱의 보존 (4)의 (ii)를 다항식의 곱의 계수식과 삼각형 이중 합으로 직접 증명한다. cor-end-matrix(main.ptx:17722–17737)는 유한생성 자유 가군의 기저 B 에 대하여 f 에 [f]_B^B 를 대응시키는 End_R(V) ≅ M_n(R) 를 진술하고, 곱 [f ∘ g]_B^B = [f]_B^B[g]_B^B 의 증명을 연습으로 남긴다. 이 항목의 (8)의 (ii) [f(T)]_B = f([T]_B) 는 그 곱의 보존을 다항식에 쓴 꼴이다. 소멸 아이디얼 I_T 와 최소다항식 m_T 는 이 출처의 이 소절에 나오지 않고, 출처는 행렬의 최소다항식을 The Cayley-Hamilton Theorem 절(main.ptx:18178–18207)에서 n^2 차원 논법으로 다룬다. 이 항목의 (9)의 (ii)는 그 차원을 쓰지 않고 기저 벡터를 하나씩 소멸시키는 다항식을 곱해 영이 아닌 원소를 얻는다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.1 Polynomials of Maps and Matrices 의 Definition, src/jc/jc4.tex:72–80; 문단, src/jc/jc4.tex:82–85; 최소다항식의 Definition, src/jc/jc4.tex:127–134; 문단, src/jc/jc4.tex:136–142; IV.1 Exercises 의 연습문제 14, src/jc/jc4.tex:1358–1372"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 아무 체 F 위에서 진술한다. 출처 IV.1 의 Definition(jc4.tex:72–80)은 f(x) = c_n x^n + ⋯ + c_1 x + c_0 에 사상 t 와 정사각행렬 T 를 대입한 f(t), f(T) 를 정한다. 문단(jc4.tex:82–85)은 T 가 t 의 표현 행렬이면 f(T) 가 f(t) 의 표현 행렬이라고 적는다(이 항목의 (8)의 (ii)). 최소다항식의 Definition(jc4.tex:127–134)은 대입하면 영이 되는 모닉 다항식 가운데 차수가 가장 작은 것으로 정하고, 이 항목은 소멸 아이디얼의 모닉 생성원으로 정의한 뒤 그 꼴을 (9)의 (ii)로 증명한다. 출처의 문단(jc4.tex:136–140)은 최고차계수 조건 때문에 최소다항식이 상수일 수 없다고 하고, 연습문제 14 의 풀이(jc4.tex:1362–1369)는 항등사상과 영사상이 같아지는 것은 자명한 공간에서뿐이라며 그 경우를 빼고 차수가 1 이상이라고 적는다. 확인 질문 '영벡터 하나뿐인 공간 위의 사상의 최소다항식은 무엇인가?'가 그 빼 둔 경우를 다룬다. 확인 질문 '$V \\ne \\{0_V\\}$가 유한차원이고 $c \\in F$일 때 $c\\, i_V$의 최소다항식은 무엇인가?'는 그 문단(jc4.tex:141–142)이 영행렬과 단위행렬의 최소다항식을 x, x − 1 로 적는 것과 연습문제 14 가 영사상과 항등사상의 최소다항식을 묻는 것을 c i_V 로 넓힌 것이다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. $L(V, V)$와 그 덧셈과 스칼라배, 영사상 $o$, 행렬이 정하는 사상 $T_A$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이고, $i_V$는 $V$ 위의 [[inverse-function|항등함수]], $S \circ T$는 [[function-composition|합성]]이며, 핵 $\operatorname{Ker}$와 상 $\operatorname{Ran}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이다. $F^n$, $M_{n \times n}(F)$, 영행렬 $O$, 단위행렬 $I_n$은 [[matrix-over-a-ring|환 위의 행렬]]의 것이고, 행렬의 곱은 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 것이며, 좌표 동형사상 $C_{\mathcal{B}}$, 기저에 관한 행렬 $[T]_{\mathcal{B}}$, 닮음은 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이고, 가역과 $Q^{-1}$은 [[invertible-matrix-over-a-field|체 위의 가역행렬]]의 것이다. 유한차원, $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. 다항식환 $F[X]$, 계수 $\operatorname{coef}_n$, 상수 다항식 $\kappa(c)$와 읽는 약속, 부정원 $X$, 나누어떨어짐 $g \mid f$는 [[polynomial-ring|다항식환]]의 것이고, 차수 $\deg$, 최고차계수, 모닉은 [[degree-of-a-polynomial|다항식의 차수]]의 것이며, 환 $F$와 $F[X]$에서의 원소의 열의 곱과 거듭제곱 $c^k$, $f^k$는 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 것이다. $c \in F$를 대입한 값 $f(c)$는 [[evaluation-homomorphism|대입 준동형]]의 것이고, 아이디얼과 주 아이디얼 $gF[X]$는 [[ideal|아이디얼]]의 것이다. 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 열과 합의 뜻으로 $F$ 위의 벡터공간 $V$, $L(V, V)$, $M_{n \times n}(F)$에서 쓴다([[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)). 아래에서 $n$은 자연수이다.

**거듭제곱.** $T \in L(V, V)$라 하자. 체 위의 행렬과 선형사상의 (2)에 의해 $S \in L(V, V)$이면 $S \circ T \in L(V, V)$이고 $i_V \in L(V, V)$이다. [[recursion-theorem|재귀 정리]]의 (1)로 $(m, S)$에서의 값이 $S \circ T$인 함수 $\mathbb{N} \times L(V, V) \to L(V, V)$를 두면, 재귀 정리에 의해 $x_T(1) = i_V$이고 모든 자연수 $m$에서 $x_T(m + 1) = x_T(m) \circ T$인 함수 $x_T : \mathbb{N} \to L(V, V)$가 정확히 하나 있다. $0$ 이상인 정수 $k$에 대하여 $T$의 **$k$제곱** $T^k$를 $x_T(k + 1)$로 정한다. 곧
$$
T^0 = i_V, \qquad T^{k+1} = T^k \circ T
$$
이다. $A \in M_{n \times n}(F)$이면 같은 방법으로 $x_A(1) = I_n$, $x_A(m + 1) = x_A(m)A$인 함수 $x_A : \mathbb{N} \to M_{n \times n}(F)$로 $A^k = x_A(k + 1)$을 정하고 $A$의 $k$제곱이라 한다. 곧 $A^0 = I_n$이고 $A^{k+1} = A^k A$이다. 지수는 $0$ 이상인 정수만 쓴다.

**대입.** $T \in L(V, V)$이고 $f \in F[X]$라 하자. $N$이 $0$ 이상인 정수이고 $l > N$인 모든 $l$에서 $\operatorname{coef}_l(f) = 0$일 때
$$
f(T) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, T^k
$$
로 정하고 $f$에 $T$를 **대입한 것**이라 한다. 오른쪽의 각 항은 $L(V, V)$의 스칼라배이므로 $f(T) \in L(V, V)$이고, 아래 (2)에 의해 $f(T)$는 $N$에 상관없다. $A \in M_{n \times n}(F)$이면 같은 $N$으로 $f(A) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, A^k \in M_{n \times n}(F)$를 $f$에 $A$를 대입한 것이라 한다. $f(T)$와 $f(A)$는 $c \in F$를 대입한 값 $f(c) \in F$와 다른 대상이다.

**소멸 아이디얼과 최소다항식.** $T \in L(V, V)$와 $A \in M_{n \times n}(F)$에 대하여
$$
\begin{aligned}
I_T &= \{f \in F[X] : f(T) = o\}, \\
I_A &= \{f \in F[X] : f(A) = O\}
\end{aligned}
$$
를 각각 $T$와 $A$의 **소멸 아이디얼**(annihilating ideal)이라 한다. $V$가 유한차원이면 아래 (9)의 (ii)에 의해 $I_T = mF[X]$인 모닉 다항식 $m \in F[X]$가 정확히 하나 있고, 이 $m$을 $T$의 **최소다항식**(minimal polynomial)이라 하며 $m_T$로 쓴다. 같은 (9)의 (iv)에 의해 $I_A = mF[X]$인 모닉 다항식 $m$이 정확히 하나 있고, 이것을 $A$의 최소다항식이라 하며 $m_A$로 쓴다. 유한차원이 아닌 공간 위의 사상에는 최소다항식을 정의하지 않는다. 이 최소다항식은 선형사상과 정사각행렬의 것으로, 강의 "다항식환과 체"의 [[algebraic-element-and-minimal-polynomial|대수적 원소와 최소다항식]]의 최소다항식(체의 원소의 것)과 다른 대상이다.

다음이 성립한다. 아래에서 $T$, $S$는 $L(V, V)$의 원소이고, $f$, $g$, $h$는 $F[X]$의 원소이며, $c \in F$, $j$와 $k$는 $0$ 이상인 정수이다.

1. (거듭제곱)
   - (i) $T^1 = T$이고 $T^j \circ T^k = T^{j+k} = T^k \circ T^j$이며 $T^{k+1} = T \circ T^k$이다. $0$ 이상인 정수 전체의 집합에서 $L(V, V)$로의 함수 $q$가 $q(0) = i_V$이고 $0$ 이상인 모든 정수 $k$에서 $q(k + 1) = q(k) \circ T$를 만족하면, 모든 $k$에서 $q(k) = T^k$이다.
   - (ii) $S \circ T = T \circ S$이면 $S \circ T^k = T^k \circ S$이다.
   - (iii) $(c\, i_V)^k = c^k i_V$이고, $k \ge 1$이면 $o^k = o$이다.
   - (iv) $A \in M_{n \times n}(F)$이면 $T_{A^k} = (T_A)^k$이다.
2. (대입한 것) $f(T)$는 $N$에 상관없다. $N$이 $0$ 이상인 정수이고 $0 \le k \le N$에서 정해진 $a_k \in F$에 대하여 $f = \sum_{k=0}^{N} a_k X^k$이면 $f(T) = \sum_{k=0}^{N} a_k T^k$이고, 모든 $v \in V$에서 $f(T)v = \sum_{k=0}^{N} a_k\, T^k v$이다.
3. (상수와 $X$) $\kappa(c)(T) = c\, i_V$이고, 특히 $\kappa(1)(T) = i_V$, $\kappa(0)(T) = o$이다. 또 $X(T) = T$, $(X^k)(T) = T^k$, $(cX^k)(T) = cT^k$, $(X - c)(T) = T - c\, i_V$이다.
4. (합, 스칼라배, 곱)
   - (i) $(f + g)(T) = f(T) + g(T)$, $(cf)(T) = c f(T)$, $(-f)(T) = -f(T)$, $(f - g)(T) = f(T) - g(T)$이다. $m - 1 \le l$인 정수 $m$, $l$과 $m \le i \le l$에서 정해진 $g_i \in F[X]$에 대하여 $\bigl(\sum_{i=m}^{l} g_i\bigr)(T) = \sum_{i=m}^{l} g_i(T)$이다.
   - (ii) $(fg)(T) = f(T) \circ g(T) = g(T) \circ f(T)$이다. 특히 $f(T) \circ T = T \circ f(T)$이다.
   - (iii) $S \circ T = T \circ S$이면 $S \circ f(T) = f(T) \circ S$이다.
5. (거듭제곱, 여러 다항식의 곱, 나누어떨어짐)
   - (i) $(f^k)(T) = (f(T))^k$이다. 특히 $\bigl((X - c)^k\bigr)(T) = (T - c\, i_V)^k$이다.
   - (ii) $l$이 자연수이고 $g_1, \dots, g_l$이 $F[X]$의 원소의 열이면 $(g_1 \cdots g_l)(T) = (g_1 \cdots g_{l-1})(T) \circ g_l(T)$이다. $l = 1$이면 $g_1 \cdots g_{l-1}$은 빈 곱 $1$이다.
   - (iii) $f = gh$이면 $f(T) = g(T) \circ h(T) = h(T) \circ g(T)$이다. 따라서 $g \mid f$이면 $\operatorname{Ker} g(T) \subseteq \operatorname{Ker} f(T)$이고 $\operatorname{Ran} f(T) \subseteq \operatorname{Ran} g(T)$이며, $g(T) = o$이면 $f(T) = o$이다.
6. (영사상, 스칼라배 사상, 영벡터 하나뿐인 공간)
   - (i) $f(o) = \operatorname{coef}_0(f)\, i_V$이고 $f(c\, i_V) = f(c)\, i_V$이다.
   - (ii) $V = \{0_V\}$이면 $o = i_V$이고 모든 $f$에서 $f(T) = o$이다.
7. (행렬) $A, B \in M_{n \times n}(F)$라 하자. (1)의 (i)–(iii)과 (2)–(5), (6)의 (i)의 각 등식과 명제에서 $T$, $S$, $V$의 원소 $v$, $i_V$, $o$, 합성을 차례로 $A$, $B$, $F^n$의 원소 $x$, $I_n$, $O$, 행렬의 곱으로 바꾼 것이 성립한다. 예컨대 $(fg)(A) = f(A)g(A) = g(A)f(A)$이고, $AB = BA$이면 $Bf(A) = f(A)B$이며, $f(cI_n) = f(c)I_n$이다. 다만 (5)의 (iii)의 $\operatorname{Ker}$, $\operatorname{Ran}$에 관한 문장은 제외한다.
8. (사상으로 옮기기, 기저, 닮음)
   - (i) $W$가 $F$ 위의 벡터공간이고 $R \in L(W, W)$이며 $\varphi : V \to W$가 선형사상으로서 $\varphi \circ T = R \circ \varphi$이면, $\varphi \circ T^k = R^k \circ \varphi$이고 $\varphi \circ f(T) = f(R) \circ \varphi$이다.
   - (ii) $A \in M_{n \times n}(F)$이면 $T_{f(A)} = f(T_A)$이다. $\mathcal{B}$가 길이 $n$인 $V$의 기저이면 $[f(T)]_{\mathcal{B}} = f([T]_{\mathcal{B}})$이다.
   - (iii) $A, Q \in M_{n \times n}(F)$이고 $Q$가 가역이면 $f(Q^{-1}AQ) = Q^{-1}f(A)Q$이다.
9. (소멸 아이디얼과 최소다항식)
   - (i) $I_T$와 $I_A$는 $F[X]$의 아이디얼이고, $A \in M_{n \times n}(F)$이면 $I_A = I_{T_A}$이다.
   - (ii) (존재) $V$가 유한차원이면 $I_T \ne \{0\}$이다. 따라서 $I_T = mF[X]$인 모닉 다항식 $m$이 정확히 하나 있다. 그 $m = m_T$에 대하여 $m_T(T) = o$이고, $f(T) = o$인 것은 정확히 $m_T \mid f$일 때이며, $f(T) = o$이고 $f \ne 0$이면 $\deg m_T \le \deg f$이고, 모닉 다항식 $g$가 $g(T) = o$이고 $\deg g = \deg m_T$이면 $g = m_T$이다.
   - (iii) $V$가 유한차원이면, $m_T = 1$인 것은 정확히 $V = \{0_V\}$일 때이다. $V \ne \{0_V\}$이면 $\deg m_T \ge 1$이다.
   - (iv) (행렬) $A \in M_{n \times n}(F)$이면 $I_A = mF[X]$인 모닉 다항식 $m$이 정확히 하나 있고, $m_A = m_{T_A}$이며 $\deg m_A \ge 1$이다. (ii)의 $T$, $o$를 $A$, $O$로 바꾼 것이 $m_A$에 대해 성립한다.
   - (v) (기저와 닮음) $\mathcal{B}$가 길이 $n$인 $V$의 기저이면 $I_T = I_{[T]_{\mathcal{B}}}$이고 $m_T = m_{[T]_{\mathcal{B}}}$이다. $A, B \in M_{n \times n}(F)$가 닮았으면 $I_A = I_B$이고 $m_A = m_B$이다.
10. (실수의 경우) $F = \mathbb{R}$이라 하자. $V$가 [[vector-space|벡터공간]]이고 체 위의 벡터공간의 (2)에 의해 $\mathbb{R}$ 위의 벡터공간으로 본다고 하면, 이 항목의 $T^k$, $f(T)$, $I_T$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 $T^k$, [[polynomial-of-linear-map|선형사상과 행렬에 다항식 대입하기]]의 $f(T)$, [[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 $I_T$와 같고, $V$가 유한차원이면 $m_T$도 그 항목의 $m_T$와 같다. $A \in M_{n \times n}(\mathbb{R})$의 $A^k$, $f(A)$, $I_A$, $m_A$도 세 항목의 것과 같다.
:::

:::english
Let $F$ be a field and $V$ a vector space over $F$. $L(V, V)$ with its addition and scalar multiplication, the zero map $o$ and the map $T_A$ given by a matrix are those of the entry on matrices and linear maps over a field; $i_V$ is the identity function on $V$, $S \circ T$ is composition, and kernel $\operatorname{Ker}$ and range $\operatorname{Ran}$ are those of the entry on linear maps over a field. $F^n$, $M_{n \times n}(F)$, the zero matrix $O$ and the identity matrix $I_n$ are those of the entry on matrices over a ring; the product of matrices is that of the entry on products of matrices over a ring; the coordinate isomorphism $C_{\mathcal{B}}$, the matrix $[T]_{\mathcal{B}}$ with respect to a basis and similarity are those of the entry on matrices with respect to bases over a field; invertibility and $Q^{-1}$ are those of the entry on invertible matrices over a field. Finite-dimensionality and $\dim_F$ are those of the entry on dimension over a field. The polynomial ring $F[X]$, the coefficients $\operatorname{coef}_n$, constant polynomials $\kappa(c)$ with their reading convention, the indeterminate $X$ and divisibility $g \mid f$ are those of the entry on polynomial rings; degree $\deg$, leading coefficient and monic are those of the entry on the degree of a polynomial; products of sequences and powers $c^k$, $f^k$ in the rings $F$ and $F[X]$ are those of the entry on finite products and powers in a commutative ring. The value $f(c)$ at $c \in F$ is that of the entry on evaluation homomorphisms, and ideals and principal ideals $gF[X]$ are those of the entry on ideals. The summation sign $\sum$ is used, in the sense of sequences and sums of the entry on vector spaces over a field, in the vector spaces $V$, $L(V, V)$ and $M_{n \times n}(F)$ over $F$ ((2)(i) of the entry on matrices over a ring). Below, $n$ is a natural number.

**Powers.** Let $T \in L(V, V)$. By (2) of the entry on matrices and linear maps over a field, $S \circ T \in L(V, V)$ whenever $S \in L(V, V)$, and $i_V \in L(V, V)$. Taking, by (1) of the recursion theorem, the function $\mathbb{N} \times L(V, V) \to L(V, V)$ whose value at $(m, S)$ is $S \circ T$, the recursion theorem gives exactly one function $x_T : \mathbb{N} \to L(V, V)$ with $x_T(1) = i_V$ and $x_T(m + 1) = x_T(m) \circ T$ for every natural number $m$. For an integer $k \ge 0$ we define the **$k$th power** $T^k$ of $T$ to be $x_T(k + 1)$. That is,
$$
T^0 = i_V, \qquad T^{k+1} = T^k \circ T.
$$
If $A \in M_{n \times n}(F)$, we define in the same way $A^k = x_A(k + 1)$ by the function $x_A : \mathbb{N} \to M_{n \times n}(F)$ with $x_A(1) = I_n$ and $x_A(m + 1) = x_A(m)A$, and call it the $k$th power of $A$. That is, $A^0 = I_n$ and $A^{k+1} = A^k A$. Only integers $\ge 0$ are used as exponents.

**Evaluation.** Let $T \in L(V, V)$ and $f \in F[X]$. When $N$ is an integer $\ge 0$ with $\operatorname{coef}_l(f) = 0$ for all $l > N$, we set
$$
f(T) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, T^k
$$
and call it **$f$ evaluated at $T$**. Each term on the right is a scalar multiple in $L(V, V)$, so $f(T) \in L(V, V)$, and by (2) below $f(T)$ does not depend on $N$. If $A \in M_{n \times n}(F)$, then with the same $N$ we call $f(A) = \sum_{k=0}^{N} \operatorname{coef}_k(f)\, A^k \in M_{n \times n}(F)$ the polynomial $f$ evaluated at $A$. $f(T)$ and $f(A)$ are different objects from the value $f(c) \in F$ at $c \in F$.

**Annihilating ideal and minimal polynomial.** For $T \in L(V, V)$ and $A \in M_{n \times n}(F)$, the sets
$$
\begin{aligned}
I_T &= \{f \in F[X] : f(T) = o\}, \\
I_A &= \{f \in F[X] : f(A) = O\}
\end{aligned}
$$
are called the **annihilating ideals** of $T$ and of $A$. If $V$ is finite-dimensional, then by (9)(ii) below there is exactly one monic polynomial $m \in F[X]$ with $I_T = mF[X]$; this $m$ is called the **minimal polynomial** of $T$ and is written $m_T$. By (9)(iv) there is exactly one monic polynomial $m$ with $I_A = mF[X]$; it is called the minimal polynomial of $A$ and is written $m_A$. No minimal polynomial is defined for maps on spaces that are not finite-dimensional. This minimal polynomial belongs to linear maps and square matrices, and is a different object from the minimal polynomial (of an element of a field) in the entry on algebraic elements and minimal polynomials of the course "Polynomial Rings and Fields".

The following hold, where $T$, $S$ are elements of $L(V, V)$, $f$, $g$, $h$ are elements of $F[X]$, $c \in F$, and $j$, $k$ are integers $\ge 0$.

1. (Powers)
   - (i) $T^1 = T$, $T^j \circ T^k = T^{j+k} = T^k \circ T^j$ and $T^{k+1} = T \circ T^k$. If $q$ is a function from the set of integers $\ge 0$ to $L(V, V)$ with $q(0) = i_V$ and $q(k + 1) = q(k) \circ T$ for every integer $k \ge 0$, then $q(k) = T^k$ for every $k$.
   - (ii) If $S \circ T = T \circ S$, then $S \circ T^k = T^k \circ S$.
   - (iii) $(c\, i_V)^k = c^k i_V$, and $o^k = o$ for $k \ge 1$.
   - (iv) If $A \in M_{n \times n}(F)$, then $T_{A^k} = (T_A)^k$.
2. (The evaluation) $f(T)$ does not depend on $N$. If $N$ is an integer $\ge 0$, $a_k \in F$ are given for $0 \le k \le N$ and $f = \sum_{k=0}^{N} a_k X^k$, then $f(T) = \sum_{k=0}^{N} a_k T^k$, and $f(T)v = \sum_{k=0}^{N} a_k\, T^k v$ for every $v \in V$.
3. (Constants and $X$) $\kappa(c)(T) = c\, i_V$; in particular $\kappa(1)(T) = i_V$ and $\kappa(0)(T) = o$. Also $X(T) = T$, $(X^k)(T) = T^k$, $(cX^k)(T) = cT^k$ and $(X - c)(T) = T - c\, i_V$.
4. (Sums, scalar multiples, products)
   - (i) $(f + g)(T) = f(T) + g(T)$, $(cf)(T) = c f(T)$, $(-f)(T) = -f(T)$ and $(f - g)(T) = f(T) - g(T)$. For integers $m$, $l$ with $m - 1 \le l$ and $g_i \in F[X]$ given for $m \le i \le l$, $\bigl(\sum_{i=m}^{l} g_i\bigr)(T) = \sum_{i=m}^{l} g_i(T)$.
   - (ii) $(fg)(T) = f(T) \circ g(T) = g(T) \circ f(T)$. In particular $f(T) \circ T = T \circ f(T)$.
   - (iii) If $S \circ T = T \circ S$, then $S \circ f(T) = f(T) \circ S$.
5. (Powers, products of several polynomials, divisibility)
   - (i) $(f^k)(T) = (f(T))^k$. In particular $\bigl((X - c)^k\bigr)(T) = (T - c\, i_V)^k$.
   - (ii) If $l$ is a natural number and $g_1, \dots, g_l$ is a sequence of elements of $F[X]$, then $(g_1 \cdots g_l)(T) = (g_1 \cdots g_{l-1})(T) \circ g_l(T)$, where for $l = 1$ the product $g_1 \cdots g_{l-1}$ is the empty product $1$.
   - (iii) If $f = gh$, then $f(T) = g(T) \circ h(T) = h(T) \circ g(T)$. Hence if $g \mid f$, then $\operatorname{Ker} g(T) \subseteq \operatorname{Ker} f(T)$ and $\operatorname{Ran} f(T) \subseteq \operatorname{Ran} g(T)$, and $g(T) = o$ implies $f(T) = o$.
6. (The zero map, scalar multiples of the identity, the space with only the zero vector)
   - (i) $f(o) = \operatorname{coef}_0(f)\, i_V$ and $f(c\, i_V) = f(c)\, i_V$.
   - (ii) If $V = \{0_V\}$, then $o = i_V$ and $f(T) = o$ for every $f$.
7. (Matrices) Let $A, B \in M_{n \times n}(F)$. The equalities and statements of (1)(i)–(iii), (2)–(5) and (6)(i), with $T$, $S$, elements $v$ of $V$, $i_V$, $o$ and composition replaced respectively by $A$, $B$, elements $x$ of $F^n$, $I_n$, $O$ and the matrix product, hold. For example $(fg)(A) = f(A)g(A) = g(A)f(A)$, $Bf(A) = f(A)B$ if $AB = BA$, and $f(cI_n) = f(c)I_n$. The sentence about $\operatorname{Ker}$ and $\operatorname{Ran}$ in (5)(iii) is excluded.
8. (Transfer along maps, bases, similarity)
   - (i) If $W$ is a vector space over $F$, $R \in L(W, W)$, and $\varphi : V \to W$ is a linear map with $\varphi \circ T = R \circ \varphi$, then $\varphi \circ T^k = R^k \circ \varphi$ and $\varphi \circ f(T) = f(R) \circ \varphi$.
   - (ii) If $A \in M_{n \times n}(F)$, then $T_{f(A)} = f(T_A)$. If $\mathcal{B}$ is a basis of $V$ of length $n$, then $[f(T)]_{\mathcal{B}} = f([T]_{\mathcal{B}})$.
   - (iii) If $A, Q \in M_{n \times n}(F)$ and $Q$ is invertible, then $f(Q^{-1}AQ) = Q^{-1}f(A)Q$.
9. (Annihilating ideal and minimal polynomial)
   - (i) $I_T$ and $I_A$ are ideals of $F[X]$, and $I_A = I_{T_A}$ for $A \in M_{n \times n}(F)$.
   - (ii) (Existence) If $V$ is finite-dimensional, then $I_T \ne \{0\}$. Hence there is exactly one monic polynomial $m$ with $I_T = mF[X]$. For this $m = m_T$: $m_T(T) = o$; $f(T) = o$ exactly when $m_T \mid f$; if $f(T) = o$ and $f \ne 0$ then $\deg m_T \le \deg f$; and if a monic polynomial $g$ satisfies $g(T) = o$ and $\deg g = \deg m_T$, then $g = m_T$.
   - (iii) If $V$ is finite-dimensional, then $m_T = 1$ exactly when $V = \{0_V\}$. If $V \ne \{0_V\}$, then $\deg m_T \ge 1$.
   - (iv) (Matrices) If $A \in M_{n \times n}(F)$, then there is exactly one monic polynomial $m$ with $I_A = mF[X]$; $m_A = m_{T_A}$ and $\deg m_A \ge 1$. The statements of (ii) with $T$, $o$ replaced by $A$, $O$ hold for $m_A$.
   - (v) (Bases and similarity) If $\mathcal{B}$ is a basis of $V$ of length $n$, then $I_T = I_{[T]_{\mathcal{B}}}$ and $m_T = m_{[T]_{\mathcal{B}}}$. If $A, B \in M_{n \times n}(F)$ are similar, then $I_A = I_B$ and $m_A = m_B$.
10. (The real case) Let $F = \mathbb{R}$. If $V$ is a vector space regarded as a vector space over $\mathbb{R}$ by (2) of the entry on vector spaces over a field, then $T^k$, $f(T)$ and $I_T$ of this entry are the same as $T^k$ of the entry on powers of linear maps and matrices, $f(T)$ of the entry on polynomials of linear maps and matrices, and $I_T$ of the entry on the minimal polynomial of a linear map, and if $V$ is finite-dimensional then $m_T$ is also the same as $m_T$ of that entry. For $A \in M_{n \times n}(\mathbb{R})$, $A^k$, $f(A)$, $I_A$ and $m_A$ are also the same as those of the three entries.
:::

## 직관

선형대수 4 에서 실수 계수의 다항식에 선형사상과 행렬을 대입했습니다. 이 항목은 같은 일을 아무 체 $F$ 위에서 합니다. $X^k$의 자리에 $T$를 $k$번 합성한 $T^k$를, 상수항의 자리에 항등함수의 배를 놓고 더합니다. 그 계산에 쓰이는 것은 덧셈, 스칼라배, 합성의 결합법칙과 분배법칙뿐이고 실수의 순서나 크기는 쓰이지 않으므로, 진술과 증명이 체 $F$ 위에서 글자 그대로 옮겨 갑니다. 실수 체에서는 선형대수 4 의 것과 같은 대상이 됩니다((10)).

새로 더한 것은 두 가지입니다. (8)은 대입이 사상을 옮겨도 지켜진다는 것입니다. $\varphi \circ T = R \circ \varphi$이면 $T$로 한 일을 $\varphi$로 옮긴 것은 $R$로 한 일과 같으므로, $T$의 다항식을 $\varphi$로 옮기면 $R$의 같은 다항식이 됩니다. 기저의 좌표 동형사상으로 옮기면 "사상에 대입한 것의 행렬"이 "행렬에 대입한 것"이 되고, 닮은 행렬에 대입한 것끼리도 닮습니다.

(9)는 최소다항식이 케일리–해밀턴 정리 없이도 있다는 것입니다. 선형대수 4 는 실수 위의 케일리–해밀턴 정리로 소멸 아이디얼에 영이 아닌 원소가 있음을 보였는데, 이 항목은 체 위의 케일리–해밀턴 정리를 쓰지 않습니다(그 정리는 가군과 유클리드 정역 위의 구조 정리 강의 8단원의 불변 인자와 특성다항식·최소다항식 항목에 있습니다). 대신 기저 벡터 $b$ 하나는 $b, Tb, \dots, T^d b$($d = \dim_F V$)가 길이 $d + 1$인 열이라 일차종속이므로 그 벡터를 소멸시키는 영이 아닌 다항식이 있습니다. 기저 벡터를 하나씩 소멸시키는 다항식을 곱해 가면 모든 기저 벡터를 소멸시키는, 곧 $T$를 영사상으로 보내는 영이 아닌 다항식이 나옵니다. 이렇게 얻은 다항식의 차수는 $d^2$까지 커질 수 있으므로, 이 항목은 최소다항식의 차수가 $d$ 이하라는 것을 진술하지 않습니다.

## 증명

:::idea
선형사상과 행렬을 함께 다룬다. 둘 다 체 $F$ 위의 벡터공간이고, 결합법칙과 분배법칙을 만족하며 스칼라와 바꿀 수 있는 곱과 그 곱의 항등원을 갖는다. 거듭제곱의 법칙은 재귀의 식에서 귀납으로 나오고, 곱의 보존은 두 합의 곱을 이중 합으로 펼쳐 삼각형 이중 합의 순서를 바꾸면 나온다. 최소다항식의 존재는 기저 벡터를 하나씩 소멸시키는 다항식을 곱해 가는 귀납이다.
:::

:::hint
$f$와 $g$의 계수가 모두 $N$보다 큰 번호에서 $0$이면, $fg$의 계수는 $2N$보다 큰 번호에서 $0$이다. $2N$까지의 합으로 세 사상을 모두 적어 본다.
:::

:::hint
$h(T)$가 $b_1, \dots, b_m$을 $0_V$로 보낸다면, $w = h(T)b_{m+1}$을 소멸시키는 영이 아닌 다항식 $g$를 $w, Tw, \dots, T^d w$의 일차종속에서 얻고 $gh$를 본다.
:::

:::proof
**쓰는 사실.** 아래에서 $\mathfrak{A}$는 $L(V, V)$이거나 $M_{n \times n}(F)$이다. $\mathfrak{A}$의 두 원소 $U$, $W$의 곱 $UW$는 $\mathfrak{A} = L(V, V)$이면 합성 $U \circ W$이고 $\mathfrak{A} = M_{n \times n}(F)$이면 행렬의 곱이며, $e$는 각각 $i_V$와 $I_n$, $\mathsf{0}$은 각각 $o$와 $O$이다. $Y$는 $\mathfrak{A}$의 원소이고, $Y^k$와 $f(Y)$는 위의 정의로 정한 $\mathfrak{A}$의 원소이다. 다음을 쓴다.

- *벡터공간.* $\mathfrak{A}$는 $F$ 위의 벡터공간이고 영벡터는 $\mathsf{0}$이다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1), [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)). 스칼라배와 합의 계산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 정의의 조건 (i)–(iv)와 (1), (4)이다.
- *결합과 항등.* $(UW)Z = U(WZ)$이고 $eU = U = Ue$이다(체 위의 행렬과 선형사상의 (2)의 (iii), [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (3), (4)).
- *분배와 스칼라.* $(U_1 + U_2)W = U_1W + U_2W$, $U(W_1 + W_2) = UW_1 + UW_2$, $(\alpha U)W = \alpha(UW) = U(\alpha W)$이다($\alpha \in F$. 체 위의 행렬과 선형사상의 (2)의 (i), (ii), 환 위의 행렬의 곱의 (4)). $\alpha = 0$으로 두면 체 위의 벡터공간의 (1)의 (i)에 의해 $\mathsf{0}W = (0U)W = 0(UW) = \mathsf{0}$이고 같은 방법으로 $W\mathsf{0} = \mathsf{0}$이다.
- *합을 보존하는 함수.* [[group-homomorphism|군 준동형]]은 [[finite-sums-in-a-ring|환의 유한 합]]의 (7)에 의해 유한 합을 유한 합으로 보낸다. 분배와 스칼라에 의해, $W$를 정하고 $U$에 $UW$를 대응시키는 함수, $U$에 $WU$를 대응시키는 함수, $\alpha \in F$를 정하고 $U$에 $\alpha U$를 대응시키는 함수는 덧셈군 $(\mathfrak{A}, +)$에서 자기 자신으로의 준동형이고, 체 위의 벡터공간의 조건 (ii)에 의해 $U$를 정하고 $\alpha$에 $\alpha U$를 대응시키는 함수는 $(F, +)$에서 $(\mathfrak{A}, +)$로의 준동형이다.

"합의 (n)"은 [[finite-sums-in-a-ring|환의 유한 합]]의 (n), "다항식환의 (n)"은 [[polynomial-ring|다항식환]]의 (n), "유한 곱의 (n)"은 환 $F$나 $F[X]$에서의 [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (n)이다. 정수의 순서와 계산은 [[well-ordering-principle]]의 진술의 (Z5)–(Z7), (L3)과 거기서 받아들인 계산 법칙, 정수의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실이다. 아래에서 $a_k = \operatorname{coef}_k(f)$, $b_k = \operatorname{coef}_k(g)$로 쓴다.

**1의 증명.** 재귀 정리로 정한 $x_Y$에 대하여 $Y^0 = x_Y(1) = e$이고 $Y^{k+1} = x_Y(k + 2) = x_Y(k + 1)Y = Y^k Y$이다. $Y^1 = Y^0 Y = eY = Y$이다. $j$를 정하고 $k$에 대한 [[mathematical-induction|귀납법]]으로 $Y^j Y^k = Y^{j+k}$를 보인다. $k = 0$이면 $Y^j e = Y^j$이다. $Y^j Y^k = Y^{j+k}$이면 결합과 항등에 의해 $Y^j Y^{k+1} = Y^j(Y^k Y) = (Y^j Y^k)Y = Y^{j+k}Y = Y^{j+k+1}$이다. $j$와 $k$를 바꾸면 $Y^k Y^j = Y^{k+j} = Y^{j+k}$이고, $j = 1$이면 $Y^{k+1} = Y^{1+k} = Y Y^k$이다. $q$가 (1)의 (i)의 조건을 만족하면 $q(0) = e = Y^0$이고, $q(k) = Y^k$이면 $q(k + 1) = q(k)Y = Y^k Y = Y^{k+1}$이므로 귀납법에 의해 모든 $k$에서 $q(k) = Y^k$이다.

(ii) $UY = YU$라 하자. $UY^0 = U = Y^0U$이고, $UY^k = Y^kU$이면 $UY^{k+1} = (UY^k)Y = (Y^kU)Y = Y^k(UY) = Y^k(YU) = Y^{k+1}U$이다.

(iii) $(ce)^0 = e = c^0 e$이고(유한 곱의 (6)의 (i)), $(ce)^k = c^k e$이면 분배와 스칼라에 의해 $(ce)^{k+1} = (c^k e)(ce) = (c^k c)(ee) = c^{k+1}e$이다. $\mathsf{0}^1 = \mathsf{0}$이고 $k \ge 1$에서 $\mathsf{0}^k = \mathsf{0}$이면 $\mathsf{0}^{k+1} = \mathsf{0}^k\mathsf{0} = \mathsf{0}$이다.

(iv) 체 위의 행렬과 선형사상의 (5)에 의해 $T_{A^0} = T_{I_n} = i_{F^n} = (T_A)^0$이고, $T_{A^k} = (T_A)^k$이면 $T_{A^{k+1}} = T_{A^k A} = T_{A^k} \circ T_A = (T_A)^k \circ T_A = (T_A)^{k+1}$이다.

**2의 증명.** $N \le N'$이 둘 다 계수가 그보다 큰 번호에서 $0$이 되는 정수라 하자. 합의 (4)를 $l = N$에 쓰면 $\sum_{k=0}^{N'} a_k Y^k = \sum_{k=0}^{N} a_k Y^k + \sum_{k=N+1}^{N'} a_k Y^k$이다. $N + 1 \le k \le N'$이면 $a_k = 0$이므로 $a_k Y^k = \mathsf{0}$이고, 합의 (3)과 (6)의 (iv)에 의해 둘째 합은 $\mathsf{0}$이다. 그런 정수 둘은 (Z5)에 의해 크기를 비교할 수 있으므로 $f(Y)$는 $N$에 상관없다. $f = \sum_{k=0}^{N} a_k X^k$이면 다항식환의 (5)의 (i)에 의해 $0 \le k \le N$에서 $\operatorname{coef}_k(f) = a_k$이고 $k > N$에서 $0$이므로 정의에서 $f(Y) = \sum_{k=0}^{N} a_k Y^k$이다. $\mathfrak{A} = L(V, V)$이고 $v \in V$이면, $L(V, V)$의 덧셈과 스칼라배의 정의에 의해 $U$에 $Uv$를 대응시키는 함수는 $(L(V, V), +)$에서 $(V, +)$로의 준동형이고 $(\alpha U)v = \alpha(Uv)$이므로, 합의 (7)에 의해 $f(T)v = \sum_{k=0}^{N} a_k\, T^k v$이다. $\mathfrak{A} = M_{n \times n}(F)$이고 $x \in F^n$이면 환 위의 행렬의 곱의 (2)에 의해 $C$에 $Cx$를 대응시키는 함수가 준동형이고 $(\alpha C)x = \alpha(Cx)$이므로 같은 방법으로 $f(A)x = \sum_{k=0}^{N} a_k\, A^k x$이다.

**4의 (i)의 증명.** $N$을 $l > N$에서 $a_l = b_l = 0$인 정수로 잡는다(두 다항식에 대한 정수 가운데 큰 쪽). 다항식환의 정의에 의해 $\operatorname{coef}_l(f + g) = a_l + b_l$이므로 $l > N$에서 $0$이고, 체 위의 벡터공간의 조건 (ii)와 합의 (6)의 (i)에 의해 $(f + g)(Y) = \sum_{k=0}^{N} (a_k Y^k + b_k Y^k) = f(Y) + g(Y)$이다. 다항식환의 (3)의 (iii)에 의해 $\operatorname{coef}_l(cf) = c a_l$이므로, 조건 (i)과 합을 보존하는 함수(스칼라배)에 의해 $(cf)(Y) = \sum_{k=0}^{N} c(a_k Y^k) = c f(Y)$이다. 다항식환의 (1)에 의해 $\operatorname{coef}_l(-f) = -a_l$이므로, 체 위의 벡터공간의 (1)의 (iii)과 합의 (6)의 (ii)에 의해 $(-f)(Y) = -f(Y)$이고, $f - g = f + (-g)$이므로 $(f - g)(Y) = f(Y) - g(Y)$이다. 끝으로 $f$에 $f(Y)$를 대응시키는 함수는 방금 보인 것에 의해 $(F[X], +)$에서 $(\mathfrak{A}, +)$로의 준동형이므로, 합의 (7)에 의해 $\bigl(\sum_{i=m}^{l} g_i\bigr)(Y) = \sum_{i=m}^{l} g_i(Y)$이다.

**3의 증명.** $\kappa(c)$는 $\operatorname{coef}_0 = c$이고 $l \ge 1$에서 $\operatorname{coef}_l = 0$이므로 $N = 0$으로 두면 합의 (1)에 의해 $\kappa(c)(Y) = cY^0 = ce$이고, 따라서 $\kappa(1)(Y) = 1e = e$, $\kappa(0)(Y) = 0e = \mathsf{0}$이다. 다항식환의 (4)의 (iii)에 의해 $\operatorname{coef}_k(X^k) = 1$이고 $l \ne k$이면 $\operatorname{coef}_l(X^k) = 0$이므로, $N = k$로 두고 합의 (6)의 (v)를 쓰면 $(X^k)(Y) = 1Y^k = Y^k$이다. $X^1 = X$와 $Y^1 = Y$에 의해 $X(Y) = Y$이다. (4)의 (i)에 의해 $(cX^k)(Y) = cY^k$이고 $(X - c)(Y) = X(Y) - \kappa(c)(Y) = Y - ce$이다.

**4의 (ii)의 증명.** (4)의 (i)에서처럼 $N$을 잡고 $M = 2N$이라 하자. 다항식환의 정의에 의해 $\operatorname{coef}_l(fg) = \sum_{j=0}^{l} a_j b_{l-j}$이다. $l > M$이고 $0 \le j \le l$이면 $j > N$이거나 $l - j > M - N = N$이므로 $a_j b_{l-j} = 0$이고, 합의 (6)의 (iv)에 의해 $\operatorname{coef}_l(fg) = 0$이다. 따라서 정의에서 $M$을 쓸 수 있고, 합을 보존하는 함수($U = Y^l$을 정하고 $\alpha \in F$에 $\alpha U$를 대응시키는 함수)와 (1)의 (i)의 $Y^l = Y^{j + (l - j)}$에 의해
$$
\begin{aligned}
(fg)(Y) &= \sum_{l=0}^{M} \Bigl(\sum_{j=0}^{l} a_j b_{l-j}\Bigr) Y^l \\
&= \sum_{l=0}^{M} \sum_{j=0}^{l} u_{j,\,l-j}
\end{aligned}
$$
이다. 여기서 $0 \le j$, $0 \le k$, $j + k \le M$인 정수의 쌍 $(j, k)$마다 $u_{j,k} = (a_j b_k) Y^{j+k}$로 둔다. [[rearranging-finite-sums-in-a-ring|유한 합의 재배열과 이중 합]]의 (5)의 (ii)를 $n = M$에 쓰면 $(fg)(Y) = \sum_{j=0}^{M} \sum_{k=0}^{M-j} u_{j,k}$이다.

$0 \le j \le M$인 각 $j$에서 안쪽 합이 $(a_j Y^j)\, g(Y)$임을 보인다. $j \le N$이면 $M - j \ge N$이므로 (2)에 의해 $g(Y) = \sum_{k=0}^{M-j} b_k Y^k$이고, 합을 보존하는 함수(왼쪽 곱), 분배와 스칼라, (1)의 (i)에 의해
$$
\begin{aligned}
(a_j Y^j)\, g(Y) &= \sum_{k=0}^{M-j} (a_j Y^j)(b_k Y^k) \\
&= \sum_{k=0}^{M-j} (a_j b_k)\, Y^{j+k} \\
&= \sum_{k=0}^{M-j} u_{j,k}
\end{aligned}
$$
이다. $j > N$이면 $a_j = 0$이므로 $(a_j Y^j)\, g(Y) = \mathsf{0}\, g(Y) = \mathsf{0}$이고, 모든 $k$에서 $u_{j,k} = \mathsf{0}$이므로 안쪽 합도 $\mathsf{0}$이다. $M \ge N$이므로 (2)에 의해 $f(Y) = \sum_{j=0}^{M} a_j Y^j$이고, 합을 보존하는 함수(오른쪽 곱, $W = g(Y)$)에 의해
$$
\begin{aligned}
(fg)(Y) &= \sum_{j=0}^{M} (a_j Y^j)\, g(Y) \\
&= f(Y)\, g(Y)
\end{aligned}
$$
이다. 다항식환의 (1)에 의해 $gf = fg$이므로 같은 것을 $g$, $f$의 순서로 쓰면 $g(Y)\, f(Y) = (fg)(Y)$이다. $g = X$이면 (3)에 의해 $f(Y)\, Y = Y f(Y)$이다.

**4의 (iii)의 증명.** $SY = YS$이면 (1)의 (ii)에 의해 모든 $k$에서 $SY^k = Y^kS$이고, 합을 보존하는 함수(왼쪽 곱과 오른쪽 곱)와 분배와 스칼라에 의해 $S f(Y) = \sum_{k=0}^{N} a_k (SY^k) = \sum_{k=0}^{N} a_k (Y^kS) = f(Y) S$이다.

**5의 증명.** (i) $k$에 대한 귀납법. 유한 곱의 (6)의 (i)에 의해 $f^0 = 1$, $f^{k+1} = f^k f$이다. (3)에 의해 $(f^0)(Y) = e = (f(Y))^0$이고, $(f^k)(Y) = (f(Y))^k$이면 (4)의 (ii)에 의해 $(f^{k+1})(Y) = (f^k)(Y)\, f(Y) = (f(Y))^{k+1}$이다. $f = X - c$에 쓰고 (3)을 쓰면 $\bigl((X - c)^k\bigr)(Y) = (Y - ce)^k$이다. (ii) 유한 곱의 (2)에 의해 $g_1 \cdots g_l = (g_1 \cdots g_{l-1})\, g_l$이고 (4)의 (ii)를 쓴다. (iii) $f = gh$이면 (4)의 (ii)에 의해 $f(Y) = g(Y)\, h(Y) = h(Y)\, g(Y)$이다. 다항식환의 (6)에 의해 $g \mid f$이면 이런 $h$가 있다. $v \in \operatorname{Ker} g(T)$이면 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (1)에 의해 $f(T)v = h(T)\bigl(g(T)v\bigr) = h(T)0_V = 0_V$이고, $v \in V$이면 $f(T)v = g(T)\bigl(h(T)v\bigr) \in \operatorname{Ran} g(T)$이다. $g(T) = o$이면 분배와 스칼라에 의해 $f(T) = h(T) \circ o = o$이다.

**6의 증명.** (i) (1)의 (iii)에 의해 $\mathsf{0}^0 = e$이고 $k \ge 1$에서 $\mathsf{0}^k = \mathsf{0}$이므로, 합의 (2)의 둘째 식으로 첫 항을 떼면 $f(\mathsf{0}) = a_0 e + \sum_{k=1}^{N} a_k \mathsf{0} = a_0 e$이다. 또 $(ce)^k = c^k e$이므로 합을 보존하는 함수($U = e$를 정한 것)에 의해 $f(ce) = \sum_{k=0}^{N} (a_k c^k) e = \bigl(\sum_{k=0}^{N} a_k c^k\bigr) e$이고, [[evaluation-homomorphism|대입 준동형]]의 정의에 의해 괄호 안은 $f(c)$이다. (ii) $V = \{0_V\}$이면 $V$의 원소는 $0_V$뿐이므로 $o$와 $i_V$는 둘 다 $0_V$를 $0_V$로 보내는 함수이고 $o = i_V$이다. $L(V, V)$의 원소는 정의역과 공역이 $V$인 함수이므로 모두 이 함수이고, 따라서 $f(T) = o$이다.

**7의 증명.** (1)의 (i)–(iii)과 (2)–(5), (6)의 (i)의 증명은 위의 네 가지 쓰는 사실과 재귀의 식만 썼고, 그것들은 $\mathfrak{A} = M_{n \times n}(F)$에서도 성립하므로 $Y = A$, $S = B$로 두면 된다.

**8의 증명.** (i) $\varphi \circ T^0 = \varphi = R^0 \circ \varphi$이고, $\varphi \circ T^k = R^k \circ \varphi$이면 $\varphi \circ T^{k+1} = (\varphi \circ T^k) \circ T = R^k \circ (\varphi \circ T) = R^k \circ (R \circ \varphi) = R^{k+1} \circ \varphi$이다. 체 위의 행렬과 선형사상의 (2)의 (i), (ii)에 의해 $L(V, V)$의 원소 $U$에 $\varphi \circ U$를, $L(W, W)$의 원소 $U'$에 $U' \circ \varphi$를 대응시키는 함수는 덧셈군의 준동형이고 스칼라배를 지키므로, 합의 (7)에 의해
$$
\begin{aligned}
\varphi \circ f(T) &= \sum_{k=0}^{N} a_k (\varphi \circ T^k) \\
&= \sum_{k=0}^{N} a_k (R^k \circ \varphi) \\
&= f(R) \circ \varphi
\end{aligned}
$$
이다.

(ii) $T_{f(A)}$에서는 (7)로 얻은 (2)의 행렬판과 체 위의 행렬과 선형사상의 (3)의 (iii)에 의해 $A$에 $T_A$를 대응시키는 함수가 덧셈과 스칼라배를 지키므로 $T_{f(A)} = \sum_{k=0}^{N} a_k T_{A^k} = \sum_{k=0}^{N} a_k (T_A)^k = f(T_A)$이다((1)의 (iv)). $\mathcal{B}$가 기저이면 $U = C_{\mathcal{B}}^{-1} \circ T \circ C_{\mathcal{B}}$는 $L(F^n, F^n)$의 원소이고([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (1)과 체 위의 선형사상과 핵의 (4)), 정의에 의해 $[T]_{\mathcal{B}} = [U]$이며 체 위의 행렬과 선형사상의 (4)에 의해 $T_{[T]_{\mathcal{B}}} = U$이다. 따라서 $C_{\mathcal{B}}^{-1} \circ T = U \circ C_{\mathcal{B}}^{-1}$이고, (i)을 $\varphi = C_{\mathcal{B}}^{-1}$에 쓰면 $C_{\mathcal{B}}^{-1} \circ f(T) = f(U) \circ C_{\mathcal{B}}^{-1}$이다. 오른쪽에서 $C_{\mathcal{B}}$를 합성하면 $C_{\mathcal{B}}^{-1} \circ f(T) \circ C_{\mathcal{B}} = f(U) = f(T_{[T]_{\mathcal{B}}}) = T_{f([T]_{\mathcal{B}})}$이므로, 행렬을 취하면 $[f(T)]_{\mathcal{B}} = [T_{f([T]_{\mathcal{B}})}] = f([T]_{\mathcal{B}})$이다.

(iii) $B = Q^{-1}AQ$라 하면 결합법칙과 $QQ^{-1} = I_n$에 의해 $Q^{-1}A = BQ^{-1}$이다. 체 위의 행렬과 선형사상의 (5)에 의해 $T_{Q^{-1}} \circ T_A = T_B \circ T_{Q^{-1}}$이므로, (i)과 (ii)에 의해 $T_{Q^{-1}} \circ T_{f(A)} = T_{f(B)} \circ T_{Q^{-1}}$, 곧 $T_{Q^{-1}f(A)} = T_{f(B)Q^{-1}}$이다. 체 위의 행렬과 선형사상의 (3)의 (iii)에 의해 $Q^{-1}f(A) = f(B)Q^{-1}$이고, 오른쪽에서 $Q$를 곱하면 $Q^{-1}f(A)Q = f(B)$이다.

**9의 증명.** (i) (3)에 의해 $0(T) = o$이므로 $0 \in I_T$이다. $f, g \in I_T$이면 (4)의 (i)에 의해 $(f - g)(T) = o - o = o$이므로 $I_T$는 덧셈군 $(F[X], +)$의 부분군이다. $f \in I_T$이고 $g \in F[X]$이면 (5)의 (iii)에 의해 $(gf)(T) = o$이고 $fg = gf$이므로, 두 흡수 조건이 성립한다. 따라서 $I_T$는 [[ideal|아이디얼]]이고, 같은 방법으로 $I_A$도 아이디얼이다. (8)의 (ii)에 의해 $T_{f(A)} = f(T_A)$이고, 체 위의 행렬과 선형사상의 (3)의 (iii)에 의해 $T_{f(A)} = T_O = o$인 것은 정확히 $f(A) = O$일 때이므로 $I_A = I_{T_A}$이다.

(ii) $d = \dim_F V$이고 $b_1, \dots, b_d$가 $V$의 기저라 하자([[dimension-over-a-field|체 위의 차원]]의 (4)). $0 \le m \le d$인 정수 $m$에 대하여 명제 $P(m)$을 "$h \ne 0$이고 $1 \le k \le m$인 모든 $k$에서 $h(T)b_k = 0_V$인 $h \in F[X]$가 있다"로 두고 $m$에 대한 귀납법으로 보인다. $P(0)$은 $h = 1$이 만족한다. $m < d$이고 $P(m)$의 $h$가 있다고 하자. $w = h(T)b_{m+1}$이라 하고, $j \in \{1, \dots, d + 1\}$마다 $w_j = T^{j-1}w$로 둔 길이 $d + 1$인 열은 체 위의 차원의 (5)의 (iii)에 의해 일차종속이다. 따라서 $\sum_{j=1}^{d+1} c_j w_j = 0_V$이고 어떤 $c_j \ne 0$인 스칼라의 열이 있다([[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 일차종속의 정의). $g = \sum_{i=0}^{d} c_{i+1} X^i$로 두면 다항식환의 (5)의 (iii)에 의해 $g \ne 0$이고, (2)와 합의 (5)에 의해 $g(T)w = \sum_{i=0}^{d} c_{i+1} T^i w = 0_V$이다. [[degree-of-a-polynomial|다항식의 차수]]의 (6)에 의해 $F[X]$는 정역이므로 $gh \ne 0$이다. (4)의 (ii)에 의해 $(gh)(T) = g(T) \circ h(T)$이므로, $k \le m$이면 $(gh)(T)b_k = g(T)0_V = 0_V$이고 $(gh)(T)b_{m+1} = g(T)w = 0_V$이다. 따라서 $gh$가 $P(m + 1)$을 만족한다. 이제 $P(d)$의 $h$를 잡는다. $v \in V$이면 $v = \sum_{k=1}^{d} x_k b_k$인 스칼라의 열이 있고([[basis-over-a-field|체 위의 기저와 좌표]]), 체 위의 선형사상과 핵의 (1)에 의해 $h(T)v = \sum_{k=1}^{d} x_k\, h(T)b_k = 0_V$이다. 따라서 $h(T) = o$, 곧 $h$는 $I_T$의 영이 아닌 원소이다. $d = 0$이어도 이 논법은 그대로이다($h = 1$이고 $V$의 원소는 빈 합 $0_V$뿐이다).

$I_T \ne \{0\}$이므로 [[principal-ideal-domain|주 아이디얼 정역]]의 (4)의 (i)에 의해 $I_T = mF[X]$인 모닉 다항식 $m$이 정확히 하나 있고, $m \in I_T$, $f \in I_T$인 것은 정확히 $m \mid f$일 때이며, $I_T$의 영이 아닌 원소 $f$에서 $\deg m \le \deg f$이다. 앞의 셋이 $m_T(T) = o$, "$f(T) = o$인 것은 정확히 $m_T \mid f$일 때", 차수의 비교이다. 모닉 $g$가 $g(T) = o$이고 $\deg g = \deg m_T$이면 $g = m_T q$인 $q$가 있고, 다항식의 차수의 (6)에 의해 $q \ne 0$, $\deg q = 0$, $q$의 최고차계수는 $1$이므로 같은 항목의 (2)에 의해 $q = 1$이고 $g = m_T$이다.

(iii) 주 아이디얼 정역의 (4)의 (i)에 의해 $m_T = 1$인 것은 정확히 $I_T = F[X]$일 때, 곧 $1 \in I_T$일 때(아이디얼의 흡수)이고, (3)에 의해 그것은 $i_V = o$일 때이다. $i_V = o$이면 모든 $v$에서 $v = i_V v = 0_V$이므로 $V = \{0_V\}$이고, 거꾸로는 (6)의 (ii)이다. $V \ne \{0_V\}$이면 $m_T \ne 1$이고, 모닉 다항식의 차수가 $0$이면 다항식의 차수의 (2)에 의해 상수 $1$이므로 $\deg m_T \ge 1$이다.

(iv) $F^n$은 유한차원이고 $F^n \ne \{0\}$이다(체 위의 차원의 (6)). (i)에 의해 $I_A = I_{T_A}$이므로 (ii)와 (iii)을 $T_A$에 쓰면 된다. 둘째 문장은 $I_A = I_{T_A}$와 $f(A) = O$인 것이 정확히 $f(T_A) = o$일 때라는 것((i)의 증명)에서 나온다.

(v) (8)의 (ii)에 의해 $[f(T)]_{\mathcal{B}} = f([T]_{\mathcal{B}})$이고, 체 위의 기저에 관한 행렬과 닮음의 (3)의 마지막 문장과 (4)의 $[o]_{\mathcal{B}} = O$에 의해 $[f(T)]_{\mathcal{B}} = O$인 것은 정확히 $f(T) = o$일 때이다. 따라서 $I_T = I_{[T]_{\mathcal{B}}}$이고, 두 최소다항식은 같은 아이디얼의 하나뿐인 모닉 생성원이므로 같다. $A$와 $B$가 닮았으면 가역인 $Q$로 $B = Q^{-1}AQ$이고, (8)의 (iii)에 의해 $f(B) = Q^{-1}f(A)Q$이다. $f(A) = O$이면 $f(B) = O$이고, $f(B) = O$이면 $f(A) = Qf(B)Q^{-1} = O$이므로 $I_A = I_B$이고 $m_A = m_B$이다.

**10의 증명.** 체 위의 행렬과 선형사상의 (6)에 의해 두 쪽의 $L(V, V)$, 덧셈, 스칼라배, $o$는 같고, 합성과 $i_V$는 함수의 것이므로 같다. 이 항목의 $T^k$를 $q(k)$로 두면 $q(0) = i_V$, $q(k + 1) = q(k) \circ T$이므로 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 (1)에 의해 그 항목의 $T^k$와 같다. 두 쪽의 $f(T)$는 같은 덧셈군 $(L(V, V), +)$에서 같은 항으로 만든 합이므로 같고, 따라서 $I_T$도 같은 집합이다. $V$가 유한차원이면([[dimension-over-a-field|체 위의 차원]]의 (7)에 의해 두 뜻이 같다) 두 $m_T$는 같은 아이디얼 $I_T$의 하나뿐인 모닉 생성원이므로 같다([[minimal-polynomial-of-linear-map|선형사상의 최소다항식]]의 (2)의 (iii)). 행렬에서는 [[matrix-over-a-ring|환 위의 행렬]]의 (7)과 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (7)에 의해 $M_{n \times n}(\mathbb{R})$와 그 연산, $I_n$, $T_A$가 선형대수 강의의 것과 같다. 이 항목의 (1)의 (iv)와 선형사상과 행렬의 거듭제곱의 (5)의 (i)에 의해 두 쪽의 $A^k$는 $T$가 같은 $(T_A)^k$이고, 체 위의 행렬과 선형사상의 (3)의 (iii)에 의해 같은 행렬이다. 그러면 $f(A)$, $I_A$가 같고, $m_A$는 같은 아이디얼의 하나뿐인 모닉 생성원이므로 같다.
:::

## 예시와 반례

:::example[법 2 의 정수 위에서 대입하면 영행렬이 되는 이차식]
$2$는 소수이므로 [[finite-integral-domain-is-a-field|유한 정역은 체이다]]의 (3)에 의해 $\mathbb{Z}_2$는 체입니다. $\mathbb{Z}_2$ 위의 행렬
$$
A = \begin{pmatrix} [0] & [1] \\ [1] & [1] \end{pmatrix}
$$
와 $f = X^2 + X + 1 \in \mathbb{Z}_2[X]$를 봅니다. 행렬의 곱으로 $A^2 = AA = \begin{pmatrix} [1] & [1] \\ [1] & [0] \end{pmatrix}$이고, (7)로 얻은 (2)의 행렬판에 의해
$$
\begin{aligned}
f(A) &= A^2 + A + I_2 \\
&= \begin{pmatrix} [1 + 0 + 1] & [1 + 1 + 0] \\ [1 + 1 + 0] & [0 + 1 + 1] \end{pmatrix} \\
&= O
\end{aligned}
$$
입니다(합은 법 $2$의 정수의 덧셈 $[a] + [b] = [a + b]$로 계산했고, $[2] = [0]$입니다). 따라서 $f \in I_A$이고, (9)의 (iv)에 의해 $m_A \mid f$, $1 \le \deg m_A \le \deg f = 2$입니다. $\deg m_A = 1$이면 $m_A = X - c$이고 $A - cI_2 = O$이어야 하는데, $A$의 $(1, 2)$ 성분이 $[1]$이라 $A$는 $cI_2$ 꼴이 아닙니다. 따라서 $\deg m_A = 2 = \deg f$이고, 둘 다 모닉이므로 (9)의 (iv)의 둘째 문장으로 행렬에 쓴 (ii)의 마지막 문장에 의해 $m_A = X^2 + X + 1$입니다.
:::

:::counterexample[성분이 같은 모양이어도 체가 다르면 대입한 것이 다른 예]
위 예시와 같은 자리에 $0$, $1$을 둔 실행렬 $A' = \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix}$와 실수 계수의 $f' = X^2 + X + 1 \in \mathbb{R}[X]$를 보면
$$
\begin{aligned}
f'(A') &= \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix} + \begin{pmatrix} 0 & 1 \\ 1 & 1 \end{pmatrix} + I_2 \\
&= \begin{pmatrix} 2 & 2 \\ 2 & 4 \end{pmatrix}
\end{aligned}
$$
이고 이것은 영행렬이 아닙니다. 실수에서는 $1 + 1 = 2 \ne 0$이기 때문입니다. $A'$의 성분은 실수이고 위 예시의 $A$의 성분은 $\mathbb{Z}_2$의 원소이므로 두 행렬은 다른 대상이고, 다항식에 대입한 결과는 행렬이 어느 체 위의 것인지에 따라 달라집니다.
:::

:::example[기저에 관한 행렬로 옮겨 계산하는 예]
$\mathbb{Z}_2^2$의 기저 $\mathcal{B} = e_2, e_1$(표준기저의 순서를 바꾼 것)과 위 예시의 $A$를 봅니다. $T_A e_2 = [1]e_1 + [1]e_2$이고 $T_A e_1 = [1]e_2$이므로, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해
$$
[T_A]_{\mathcal{B}} = \begin{pmatrix} [1] & [1] \\ [1] & [0] \end{pmatrix}
$$
입니다. 이 행렬을 $D$라 하면 $D^2 = \begin{pmatrix} [0] & [1] \\ [1] & [1] \end{pmatrix}$이고 $D^2 + D + I_2 = O$입니다. 이것은 (8)의 (ii)가 말하는 $f([T_A]_{\mathcal{B}}) = [f(T_A)]_{\mathcal{B}} = [o]_{\mathcal{B}} = O$와 맞고, (9)의 (v)에 의해 $m_D = m_{T_A} = m_A = X^2 + X + 1$입니다.
:::

## 확인 질문

:::check[영벡터 하나뿐인 공간 위의 사상의 최소다항식은 무엇인가?]
$1$입니다. $V = \{0_V\}$는 유한차원이고(빈 열이 기저), (9)의 (iii)에 의해 $m_T = 1$입니다. 실제로 (6)의 (ii)에 의해 $o = i_V$이므로 상수 다항식 $1$을 대입한 $\kappa(1)(T) = i_V$가 이미 영사상입니다.
:::

:::check[$V \ne \{0_V\}$가 유한차원이고 $c \in F$일 때 $c\, i_V$의 최소다항식은 무엇인가?]
$X - c$입니다. (3)에 의해 $(X - c)(c\, i_V) = c\, i_V - c\, i_V = o$이므로 $X - c \in I_{c\, i_V}$이고, (9)의 (ii)에 의해 $m_{c\, i_V} \mid X - c$입니다. (9)의 (iii)에 의해 $\deg m_{c\, i_V} \ge 1 = \deg(X - c)$이므로 차수가 같고, 둘 다 모닉이므로 (9)의 (ii)의 마지막 문장에 의해 $m_{c\, i_V} = X - c$입니다.
:::
