---
title: 멱영사상의 조르당 기저
title_en: Jordan Bases of Nilpotent Maps
aliases: [멱영사상의 조르당 표준형, 멱영행렬의 조르당 표준형, 사슬 기저, Jordan basis of a nilpotent map, Jordan canonical form of a nilpotent operator]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 유한차원 벡터공간 위의 멱영사상 N 에는 N 의 조르당 사슬들을 이어 붙인 기저가 있고, 그 첫 벡터들은 N 의 핵의 기저가 되게 잡을 수 있다. 그런 기저에서 N 의 행렬은 대각성분이 0 인 조르당 블록들의 조르당 행렬이다. 영벡터만의 공간이 아니면 멱영지수는 가장 긴 사슬의 길이여서 공간의 차원 이하이고, 차원이 n 이면 N 의 n 제곱은 영사상이며, 차원 n 이 1 이상이면 선형사상이 멱영인 것은 정확히 특성다항식이 (−1)ⁿtⁿ 일 때이다.
requires: [real-function-space, real-number-arithmetic, prime-number, well-ordering-principle, strong-induction, vector-space, subspace, linear-independence, basis, sequences-in-a-subspace, independent-and-spanning-bounds, dimension, dimension-of-subspace, extension-to-a-basis, linear-map-examples, kernel-and-range, rank-and-nullity, rank-nullity-theorem, linear-map-determined-by-basis, invariant-subspaces-of-self-adjoint-map, matrix, matrix-product-properties, invertible-matrix, change-of-basis-and-similarity, matrix-in-bases, eigenvalue-iff-root, product-of-polynomial-functions, split-characteristic-polynomial, algebraic-multiplicity, consequences-of-cayley-hamilton, concatenating-bases, power-of-linear-map, finite-preimages-lemma, jordan-block, nilpotent-map, jordan-chain, independence-of-jordan-chains]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, 4.2 Jordan canonical form of a nilpotent operator, Theorem 4.2 와 그 증명, Definition 과 Corollary 4.3, pp.268–269; 4.3 Dot diagrams 와 4.4 Computing a Jordan canonical basis, pp.270–271"
    checked: original
    note: "출처 Theorem 4.2(p.268)는 멱영 연산자 A : V → V 에 대하여 V 에 A 의 사슬들의 합집합으로 된 기저가 있다고 진술하고, 증명은 n = dim V 에 대한 귀납이다. 출처는 n = 1 을 기초로 두고 'trivial' 이라 적으며, 귀납 단계에서 A 가 가역이 아니므로 dim Ran A < dim V 라 하고 X = Ran A 에 귀납 가정을 쓴다. 출처는 Ran A = {0}(A 가 영사상)인 경우를 따로 말하지 않는다. 이 항목은 dim V = 0(빈 모임이 조르당 기저)을 기초로 두는 강한 귀납으로 그 경우를 포함한다. 출처는 X 의 사슬마다 끝 벡터가 Ran A 에 들므로 'one can find a vector' 로 원상을 하나씩 잡아 사슬을 늘리고, 첫 벡터들을 Ker A 의 기저로 늘린 뒤(u₁, …, u_q), Theorem 4.1 로 일차독립을 얻고 개수 rank A + r + q = dim V 로 기저임을 보인다. 이 항목의 (1)의 증명은 이 길을 따르되, 원상들은 finite-preimages-lemma 의 (3)으로 한꺼번에 열로 얻고, 첫 벡터들의 일차독립은 independence-of-jordan-chains 의 (3)으로 밝힌다. 출처의 Definition(p.269)은 이런 기저를 Jordan canonical basis 라 하고 하나로 정해지지 않는다고 적는다. Corollary 4.3(p.269)은 그 기저에서의 행렬이 (4.1) 꼴의 블록과 영 블록 하나로 된 블록 대각 꼴이라고 진술한다. 이 항목의 (2)는 1 × 1 영 블록을 합치지 않은 꼴이다. 출처 4.3절(pp.270–271)은 사슬마다 한 열을 두고 첫째 줄에 첫 벡터들을 놓는 점 그림(dot diagram)을 그리고, 첫째 줄의 점의 개수, 곧 사슬의 개수가 dim Ker A 라고 적는다. (1)의 둘째 문장은 그 가운데 이 항목이 만든 모임에 대한 것이다. 출처 4.4절(p.271)은 A^{p₁} = 0 인 가장 작은 음 아닌 정수 p₁ 이 점 그림의 분석에서 가장 긴 사슬의 길이라고 적는다. (3)의 첫 문장은 이것과 같은 내용이고, 이 항목은 그것을 점 그림 없이 증명한다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 le:LongestTowerIsIndex, src/jc/jc3.tex:860–880; th:NilMapHasStrBas 와 그 증명, src/jc/jc3.tex:998–1115; cor:NilpotentMatCanonForm, src/jc/jc3.tex:1116–1124; III.2 의 예와 연습문제, src/jc/jc3.tex:1132–1234, 1638–1659, 1876–1877, 1883–1885, 2052–2054; IV.2 의 le:NilIffOnlyEigenZero 의 증명, src/jc/jc4.tex:1805–1810; IV.2 의 ex:SingJordBlock, src/jc/jc4.tex:1859–2005"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. th:NilMapHasStrBas(jc3.tex:998–1002)는 멱영 변환에 t-string basis 가 있고 string 의 개수와 길이가 t 로 정해진다고 진술한다. 증명(jc3.tex:1033–1115)은 멱영지수에 대한 귀납이고, R(t) 의 string basis 에서 각 string 의 끝 벡터들이 R(t) ∩ N(t) 의 기저라는 것과 차원 공식 dim(R + N) = dim R + dim N − dim(R ∩ N) 을 쓰며, 원상 v₁, …, v_i 를 쓰고 일차독립의 확인은 연습문제로 남긴다. 이 항목은 차원에 대한 강한 귀납과 계수–퇴화차수 정리로 증명하고, 두 부분공간의 합의 차원 공식은 쓰지 않는다. string 의 개수와 길이가 정해진다는 부분은 이 항목이 진술하지 않는다. le:LongestTowerIsIndex(jc3.tex:860–880)는 string basis 가 있으면 멱영지수가 가장 긴 string 의 길이와 같다고 진술한다. (3)의 첫 문장이 그것이다. cor:NilpotentMatCanonForm(jc3.tex:1116–1124)은 모든 멱영행렬이 대각선 아래에 1 이 블록으로 놓인 행렬과 닮았다고 진술한다. (2)의 둘째 문장은 그것을 1 을 대각선 위에 둔 꼴로 진술한 것이고, 연습문제(jc3.tex:2052–2054)는 대각선 위의 꼴로 보이라고 한다. 연습문제(jc3.tex:1876–1877)는 2차원 공간에 멱영지수가 3 인 멱영 변환이 있는지 묻는다. 확인 질문 '2차원 공간 위의 멱영사상의 멱영지수는 무엇일 수 있는가?'는 같은 물음이다. 연습문제(jc3.tex:1883–1885)는 이 정리의 증명에서 기초를 멱영지수 0 으로 두지 않는 까닭을 묻는다. (4)의 거꾸로는 IV.2 의 le:NilIffOnlyEigenZero 의 증명 둘째 부분(jc4.tex:1805–1810)이 특성다항식이 x^n 이면 변환이 그 특성다항식을 만족한다는 le:MatSatItsCharPoly 로 t^n 이 영사상임을 얻는 것과 같은 길이다. 예시 '증명의 순서로 만든 ℝ³ 의 조르당 기저'와 '멱영행렬을 조르당 행렬과 닮게 하는 행렬'은 III.2 의 예(jc3.tex:1132–1234)가 2 × 2 멱영행렬에서 핵의 벡터와 그 원상으로 string basis 를 잡고 닮음을 주는 행렬을 구하는 것, IV.2 의 ex:SingJordBlock(jc4.tex:1859–2005)이 같은 순서로 string basis 를 찾는 것, III.2 연습문제(jc3.tex:1638–1659)의 (b)가 계수 1 인 3 × 3 멱영행렬을 canonical form 으로 바꾸게 하는 것과 같은 발상이다. 반례 '길이가 모두 1 인 조르당 기저가 없는 멱영사상의 예'의 논증은 th:NilMapHasStrBas 의 증명의 기초 단계(jc3.tex:1035–1039, 멱영지수가 1 이면 영사상이고 아무 기저나 string basis)를 거꾸로 본 것이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사슬의 일차독립의 R(P) 귀납 통독, 멱영 판정의 두 방향과 V = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $N \in L(V, V)$가 [[nilpotent-map|멱영사상]]이며 그 멱영지수가 $m$이라 하자. $N$의 사슬의 모임, 그 이어 붙인 열과 첫 벡터의 열, $N$의 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이고, 조르당 블록과 조르당 행렬은 [[jordan-block|조르당 블록과 조르당 행렬]]의 것이다.

1. (존재) $N$의 사슬의 모임으로서 $N$의 조르당 기저이고 그 첫 벡터의 열이 $\operatorname{Ker} N$([[kernel-and-range|핵과 상]])의 [[basis|기저]]인 것이 있다. 이런 모임의 사슬의 개수 $r$은 $\dim \operatorname{Ker} N$이다. $V = \{0_V\}$이면 빈 모임이 그런 모임이다.
2. (행렬) $\dim V = n \ge 1$이고 $N$의 사슬의 모임 $(p, b)$가 $N$의 조르당 기저이며 그 이어 붙인 열이 $c$이면, 사슬의 개수 $r$은 $1$ 이상이고 $p_1 + \cdots + p_r = n$이며, $[N]_c$([[matrix-in-bases|기저에 관한 선형사상의 행렬]])는 블록이 차례로 $J_{p_1}(0), \dots, J_{p_r}(0)$인 조르당 행렬이다. 따라서 $n$이 자연수이고 $A$가 $n \times n$ 멱영행렬이면, 자연수 $r$, 합이 $n$인 자연수의 열 $p_1, \dots, p_r$, 가역 $n \times n$ 행렬 $Q$가 있어
   $$
   A = QMQ^{-1}
   $$
   이다. 여기서 $M$은 블록이 차례로 $J_{p_1}(0), \dots, J_{p_r}(0)$인 조르당 행렬이다.
3. (멱영지수와 가장 긴 사슬) $V \ne \{0_V\}$이고 $N$의 사슬의 모임 $(p, b)$가 $N$의 조르당 기저이면, 길이 $p_1, \dots, p_r$ 가운데 가장 큰 것은 멱영지수 $m$이다. 따라서 $V \ne \{0_V\}$이고 $\dim V = n$이면 $m \le n$이다. 또 $V = \{0_V\}$이든 아니든 $\dim V = n$이면 $N^n = o$이다($V = \{0_V\}$이면 $n = 0$이고 $N^0 = i_V = o$이다).
4. (특성다항식) $\dim V = n \ge 1$이면 $N$의 특성다항식은 $p_N = (-1)^n t^n$이고, $p_N$은 [[split-characteristic-polynomial|완전히 인수분해된다]](길이 $1$인 열 $\mu_1 = 0$, $m_1 = n$으로 된 완전 인수분해). $N$에서 $0$의 [[algebraic-multiplicity|대수적 중복도]]는 $n$이다. 거꾸로 $\dim V = n \ge 1$이고 $T \in L(V, V)$의 특성다항식이 $p_T = (-1)^n t^n$이면 $T^n = o$이고 $T$는 멱영이다. 따라서 $\dim V = n \ge 1$이면 $T \in L(V, V)$가 멱영인 것은 정확히 $p_T = (-1)^n t^n$일 때이다. $n$이 자연수이고 $A$가 $n \times n$ 행렬이면, $A$가 멱영인 것은 정확히 $p_A = (-1)^n t^n$일 때이다.
:::

:::english
Let $V$ be a finite-dimensional vector space and $N \in L(V, V)$ a nilpotent map with index of nilpotency $m$. Collections of chains of $N$, their concatenated sequences and sequences of initial vectors, and Jordan bases of $N$ are those of the entry on Jordan chains, and Jordan blocks and Jordan matrices are those of their entry.

1. (Existence) There is a collection of chains of $N$ that is a Jordan basis of $N$ and whose sequence of initial vectors is a basis of $\operatorname{Ker} N$. The number $r$ of chains in such a collection is $\dim \operatorname{Ker} N$. If $V = \{0_V\}$, the empty collection is such a collection.
2. (Matrix) If $\dim V = n \ge 1$ and a collection $(p, b)$ of chains of $N$ is a Jordan basis of $N$ with concatenated sequence $c$, then the number of chains $r$ is at least $1$, $p_1 + \cdots + p_r = n$, and $[N]_c$ is the Jordan matrix with blocks $J_{p_1}(0), \dots, J_{p_r}(0)$ in this order. Hence, if $n$ is a natural number and $A$ is an $n \times n$ nilpotent matrix, there are a natural number $r$, a sequence of natural numbers $p_1, \dots, p_r$ with sum $n$, and an invertible $n \times n$ matrix $Q$ with
   $$
   A = QMQ^{-1},
   $$
   where $M$ is the Jordan matrix with blocks $J_{p_1}(0), \dots, J_{p_r}(0)$ in this order.
3. (Index of nilpotency and the longest chain) If $V \ne \{0_V\}$ and a collection $(p, b)$ of chains of $N$ is a Jordan basis of $N$, then the largest of the lengths $p_1, \dots, p_r$ is the index of nilpotency $m$. Hence, if $V \ne \{0_V\}$ and $\dim V = n$, then $m \le n$. Moreover, whether or not $V = \{0_V\}$, if $\dim V = n$ then $N^n = o$ (if $V = \{0_V\}$ then $n = 0$ and $N^0 = i_V = o$).
4. (Characteristic polynomial) If $\dim V = n \ge 1$, then the characteristic polynomial of $N$ is $p_N = (-1)^n t^n$, and $p_N$ splits (with the complete factorization given by sequences of length $1$, $\mu_1 = 0$ and $m_1 = n$). The algebraic multiplicity of $0$ in $N$ is $n$. Conversely, if $\dim V = n \ge 1$ and the characteristic polynomial of $T \in L(V, V)$ is $p_T = (-1)^n t^n$, then $T^n = o$ and $T$ is nilpotent. Hence, if $\dim V = n \ge 1$, then $T \in L(V, V)$ is nilpotent exactly when $p_T = (-1)^n t^n$. If $n$ is a natural number and $A$ is an $n \times n$ matrix, then $A$ is nilpotent exactly when $p_A = (-1)^n t^n$.
:::

## 직관

멱영사상을 한 번 적용하면 공간이 상 $\operatorname{Ran} N$으로 줄어들고, 공간이 영벡터만이 아니면 멱영사상의 핵도 영벡터만이 아니어서 상의 차원이 엄밀히 작아집니다. 그래서 차원에 대한 귀납으로 상에서 먼저 사슬 기저를 얻을 수 있습니다. 상의 사슬마다 끝 벡터는 상에 드므로 $N$으로 그 벡터에 가는 벡터가 있고, 그것을 덧붙여 사슬을 한 칸씩 늘립니다. 마지막으로 늘린 사슬들의 첫 벡터를 핵의 기저로 늘리고, 새로 들어온 핵의 벡터는 길이 $1$인 사슬로 둡니다.

다 모은 사슬들의 첫 벡터는 핵의 기저이므로 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]에 의해 이어 붙인 열이 일차독립입니다. 벡터의 개수는 "상의 차원 + 늘린 사슬의 개수 + 핵에서 새로 넣은 개수", 곧 상의 차원과 핵의 차원의 합이고, [[rank-nullity-theorem|계수–퇴화차수 정리]]에 의해 그것이 $\dim V$입니다. 그래서 기저가 됩니다.

기저가 정해지면 $N$은 사슬마다 한 칸씩 앞으로 옮기는 사상이므로, 가장 긴 사슬이 사라지기까지 걸리는 횟수가 멱영지수입니다. 사슬의 길이를 모두 더하면 $\dim V$이므로, 영벡터만의 공간이 아니면 멱영지수는 차원보다 클 수 없습니다(영벡터만의 공간에서는 멱영지수가 $1$이고 차원이 $0$입니다).

## 증명

:::idea
$\dim V$에 대한 강한 귀납법을 쓴다. 상 $\operatorname{Ran} N$의 조르당 기저의 사슬을 원상으로 하나씩 늘리고, 첫 벡터들을 핵의 기저로 늘려 길이 $1$인 사슬을 더한다. 일차독립은 첫 벡터로, 기저인 것은 개수로 보인다.
:::

:::hint
$V \ne \{0_V\}$이면 [[nilpotent-map|멱영사상]]의 (3)에 의해 $\dim \operatorname{Ker} N \ge 1$이므로 $\dim \operatorname{Ran} N < \dim V$입니다. $\operatorname{Ran} N$은 $N$-불변이고 $N$을 그리로 제한한 사상도 멱영입니다.
:::

:::hint
늘린 모임의 길이의 합은 (상의 조르당 기저의 길이) $+ r + q$입니다. 이것을 계수와 퇴화차수로 쓰십시오.
:::

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7), (L1), (L2)로 인용한다. [[jordan-chain|조르당 사슬]]을 "사슬 항목", [[independence-of-jordan-chains|조르당 사슬의 일차독립]]을 "독립 항목"이라 부른다.

**(1).** $0$ 이상인 정수 $d$에 대하여 다음 명제를 $S(d)$라 하자.

> $S(d)$: $\dim W = d$인 모든 유한차원 벡터공간 $W$와 모든 멱영사상 $N' \in L(W, W)$에 대하여, $N'$의 사슬의 모임으로서 $N'$의 조르당 기저이고 첫 벡터의 열이 $\operatorname{Ker} N'$의 기저인 것이 있다.

[[strong-induction|강한 귀납법]](시작점 $0$)으로 모든 $d \ge 0$에서 $S(d)$를 보인다.

기초 단계 $S(0)$: [[dimension|유한차원과 차원]]의 (3)에 의해 $W = \{0_W\}$이다. 빈 모임의 이어 붙인 열과 첫 벡터의 열은 빈 열이고, [[basis|기저]]의 (Q1)에 의해 빈 열은 $W$의 기저이다. $\operatorname{Ker} N' \subseteq W = \{0_W\}$이고 핵은 부분공간이므로 $\operatorname{Ker} N' = \{0_W\}$이며, 같은 (Q1)에 의해 빈 열은 그 기저이다.

귀납 단계: $d \ge 1$이고 $0 \le d' < d$인 모든 $d'$에서 $S(d')$이 참이라 하자. $\dim V = d$이고 $N \in L(V, V)$가 멱영이라 하자.

(가) 상과 그 위의 제한. $\dim V = d \ge 1$이므로 유한차원과 차원의 (3)에 의해 $V \ne \{0_V\}$이고, [[nilpotent-map|멱영사상]]의 (3)의 (ii)에 의해 $\operatorname{Ker} N \ne \{0_V\}$이다. $\operatorname{Ker} N$은 유한차원이고([[dimension-of-subspace|부분공간의 차원]]의 (1)) 유한차원과 차원의 (3)에 의해 $g = \dim \operatorname{Ker} N \ne 0$이므로 (Z5), (Z1)에 의해 $g \ge 1$이다. $X = \operatorname{Ran} N$이라 하면 $X$는 [[kernel-and-range|핵과 상]]의 (1)에 의해 부분공간이고 부분공간의 차원의 (1)에 의해 유한차원이며, [[rank-nullity-theorem|계수–퇴화차수 정리]]와 [[rank-and-nullity|계수와 퇴화차수]]에 의해 $\dim X = d - g$이다. 따라서 $0 \le \dim X < d$이다. $x \in X$이면 $Nx$는 $N$의 값이므로 $Nx \in X$이고, $X$는 $N$-불변이다([[invariant-subspaces-of-self-adjoint-map|불변 부분공간]]의 정의). 멱영사상의 (6)에 의해 $N|_X : X \to X$는 멱영이다. $S(\dim X)$를 $W = X$, $N' = N|_X$에 쓰면 $N|_X$의 사슬의 모임으로서 $N|_X$의 조르당 기저인 것이 있다. 그 사슬의 개수를 $r \ge 0$, 길이를 $p_1, \dots, p_r$, 함수를 $b$, 이어 붙인 열을 $c$라 하자.

(나) $X$의 사슬은 $V$의 사슬이다. 사슬 항목의 (7)을 $T = N$, $E = X$, $\lambda = 0$에 쓰면(그 (1)의 (iv)에 의해 $0$에 속하는 사슬은 사슬이다) $(p, b)$는 $N$의 사슬의 모임이기도 하고 이어 붙인 열 $c$와 첫 벡터의 열은 같다. [[subspace|부분공간]]의 (P1)에 의해 $X$의 영벡터는 $0_V$이다. $c$는 $X$의 기저이므로 [[sequences-in-a-subspace|부분공간 안의 열]]의 (J4)에 의해 $V$에서 일차독립이고 그 길이는 $\dim X$이다(유한차원과 차원의 (2). $r = 0$이면 $c$는 빈 열이고 $X = \{0_V\}$이다). 독립 항목의 (3)에 의해 첫 벡터의 열 $u_1, \dots, u_r$($u_k = b_{k,1}$)은 일차독립이다($r = 0$이면 빈 열).

(다) 사슬을 늘린다. $r \ge 1$이라 하자. 끝 벡터 $b_{k,p_k}$는 $c$의 항이므로 $X = \operatorname{Ran} N$에 든다. [[finite-preimages-lemma|유한 개의 존재를 하나의 열로 모으기]]의 (3)의 (ii)를 $k$번째 항이 $b_{k,p_k}$인 열에 쓰면, 모든 $k$에서 $Nx_k = b_{k,p_k}$인 $V$의 열 $x_1, \dots, x_r$이 있다. 사슬 항목의 (2)의 (ii)에 의해 각 $k$에서 $\mathcal{B}_k$에 $x_k$를 덧붙인 열은 첫 벡터가 $u_k$인 길이 $p_k + 1$인 $N$의 사슬이다.

(라) 핵의 기저로 늘린다. 각 $u_k$는 사슬 항목의 (1)의 (iii)에 의해 $\operatorname{Ker} N$에 들고, $u_1, \dots, u_r$은 일차독립이다((나), 부분공간 안의 열의 (J3)). [[extension-to-a-basis|기저로 늘리기]]의 (2)를 벡터공간 $\operatorname{Ker} N$($\dim = g$)에 쓰면 $r \le g$이고, $u_1, \dots, u_r$과 이어 붙인 열이 $\operatorname{Ker} N$의 기저인 길이 $q = g - r$인 열 $z_1, \dots, z_q$가 있다($r = 0$이면 $z$ 자신이 기저이다). 각 $z_l$은 기저의 항이므로 [[linear-independence|일차독립]]의 (I1)에 의해 $0_V$가 아니고 $Nz_l = 0_V$이므로, 사슬 항목의 (2)의 (iii)에 의해 길이 $1$인 사슬이다.

(마) 새 모임. $r + q = g \ge 1$이다. 길이 $r + q$인 자연수의 열 $p'$을 $k \le r$에서 $p'_k = p_k + 1$, $1 \le l \le q$에서 $p'_{r+l} = 1$로 두고, 그 첨수의 집합 $\Lambda'$ 위의 함수 $b'$을 $k \le r$, $j \le p_k$이면 $b'_{k,j} = b_{k,j}$, $k \le r$이면 $b'_{k,p_k+1} = x_k$, $b'_{r+l,1} = z_l$로 둔다((Z5)에 의해 $\Lambda'$의 각 원소는 이 가운데 정확히 한 경우에 든다. [[real-function-space|(G)]]). (다)와 (라)에 의해 $(p', b')$은 $N$의 사슬 $r + q$개의 모임이고, 그 첫 벡터의 열은 $u_1, \dots, u_r, z_1, \dots, z_q$이므로 $\operatorname{Ker} N$의 기저이다. 특히 이 열은 일차독립이다(부분공간 안의 열의 (J4)).

(바) 개수. $p'$으로 정한 자리를 $s'_k$, $p$로 정한 자리를 $s_k$($r = 0$이면 $s_0 = 0$)라 하자. [[concatenating-bases|이어 붙인 기저]]의 (2)의 (i)과 $k$에 대한 귀납에 의해 $0 \le k \le r$에서 $s'_k = s_k + k$이고($s'_{k+1} = s'_k + p'_{k+1} = (s_k + k) + (p_{k+1} + 1) = s_{k+1} + (k + 1)$), $0 \le l \le q$에서 $s'_{r+l} = s'_r + l$이다([[real-number-arithmetic|(K1)]], (K2)). 따라서 새 모임의 이어 붙인 열의 길이는
$$
\begin{aligned}
s'_{r+q} &= s_r + r + q = \dim X + g \\
&= \operatorname{rank} N + \operatorname{nullity} N = d
\end{aligned}
$$
이다($s_r$은 $c$의 길이 $\dim X$, 계수–퇴화차수 정리). 독립 항목의 (2)에 의해 이 이어 붙인 열은 일차독립이고 $\dim V = d$이므로 $V$의 기저이다. 곧 $(p', b')$은 $N$의 조르당 기저이고 첫 벡터의 열은 $\operatorname{Ker} N$의 기저이다. 따라서 $S(d)$가 참이다.

$S(\dim V)$가 (1)의 첫 문장이다. 이런 모임의 첫 벡터의 열은 길이 $r$인 $\operatorname{Ker} N$의 기저이므로 유한차원과 차원의 (2)에 의해 $r = \dim \operatorname{Ker} N$이다. $V = \{0_V\}$인 경우는 기초 단계에서 보았다.

**(2).** 사슬 항목의 (6)의 (iii)에 의해 $r \ge 1$이고, 그 (6)의 (i)에 의해 $s_r = n$이며 $[N]_c$는 블록이 차례로 $J_{p_1}(0), \dots, J_{p_r}(0)$인 조르당 행렬 $M$이다. $A$가 $n \times n$ 멱영행렬이면 멱영사상의 (5)의 (i)에 의해 $T_A : \mathbb{R}^n \to \mathbb{R}^n$은 멱영이고, $\dim \mathbb{R}^n = n$이므로(유한차원과 차원의 (4)) (1)과 지금 본 것에 의해 이어 붙인 열 $c$가 $\mathbb{R}^n$의 기저이고 $[T_A]_c = M$인 모임이 있다. $k$번째 열이 $c_k$인 행렬을 $Q$라 하면([[matrix|행렬]]의 (4)) [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $Q$는 가역이고 $M = Q^{-1}AQ$이다. [[matrix-product-properties|행렬 곱의 성질]]의 (1)(결합법칙)과 (4)($I_n$을 곱해도 그대로), [[invertible-matrix|가역]]의 정의($QQ^{-1} = Q^{-1}Q = I_n$)에 의해 $QMQ^{-1} = (QQ^{-1})A(QQ^{-1}) = A$이다.

**(3).** $\dim V = n$이라 하자. $V \ne \{0_V\}$이므로 $n \ge 1$이고 (2)에 의해 $r \ge 1$, $s_r = n$이다. 정수의 집합 $\{p_1, \dots, p_r\}$은 공집합이 아니고, 이어 붙인 기저의 (2)의 (i)에 의해 $p_k \le s_{k-1} + p_k = s_k \le s_r = n$이므로 위로 유계이다. 정렬 원리의 (4)에 의해 최대 원소 $P$가 있고, $P = p_k$인 $k$가 있으며 $P \le n$이다.

$c$의 각 항은 사슬 항목의 (4)의 (i)에 의해 어떤 $(k, j) \in \Lambda$의 $b_{k,j}$이고, $j \le p_k \le P$이므로 그 (1)의 (i)에 의해 $N^P b_{k,j} = 0_V$이다. $c$는 $V$를 생성하므로 [[linear-map-determined-by-basis|기저로 정해지는 선형사상]]의 (1)을 $N^P$와 [[linear-map-examples|영사상]] $o$에 쓰면 $N^P = o$이다. 멱영사상의 (1)에 의해 $m \le P$이다. $m < P$라 하자. 그러면 $P \ge 2$이고 $P - 1 \ge m$이므로 멱영사상의 (1)에 의해 $N^{P-1} = o$이다. 그런데 $p_k = P$인 사슬에서 사슬 항목의 (1)의 (ii)에 의해 $N^{P-1} b_{k,P} = b_{k,1} \ne 0_V$이므로 모순이다. 따라서 (Z5)에 의해 $m = P$이다. $P \le n$이므로 $m \le n$이고, 멱영사상의 (1)에 의해 $N^n = o$이다. $V = \{0_V\}$이면 [[power-of-linear-map|거듭제곱]]의 (4)의 (iv)에 의해 $N^0 = i_V = o$이다.

**(4).** (1)과 (2)에 의해 $V$의 기저 $c$로서 $[N]_c$가 블록이 $J_{p_1}(0), \dots, J_{p_r}(0)$인 조르당 행렬인 것이 있다. [[eigenvalue-iff-root|고윳값과 특성다항식의 근]]의 (5)의 정의에 의해 $p_N = p_{[N]_c}$이고, [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (iv)에 의해 $p_{[N]_c} = (-1)^n (t - 0)^n = (-1)^n t^n$이다. [[product-of-polynomial-functions|다항함수의 곱]]의 (2)에 의해 항이 $(t - 0)^n$ 하나인 길이 $1$인 열의 곱은 $(t - 0)^n$이므로, 길이 $1$인 열 $\mu_1 = 0$과 $m_1 = n$은 $p_N$의 완전 인수분해이다(완전히 인수분해되는 특성다항식의 정의의 $r$, $\mu$, $m$을 길이 $1$인 열 $\mu_1 = 0$, $m_1 = n$으로 둔 것. 선형사상에 대해서는 $p_N$으로 정한다). 완전히 인수분해되는 특성다항식의 (2)의 (iii)을 $[N]_c$에 쓰면 $[N]_c$에서 $0$의 대수적 중복도는 $n$이고, [[algebraic-multiplicity|대수적 중복도]]의 (6)의 (ii)에 의해 $N$에서도 $n$이다. $A$가 $n \times n$ 멱영행렬이면 멱영사상의 (5)의 (i)에 의해 $T_A$가 멱영이므로 $p_{T_A} = (-1)^n t^n$이고, 고윳값과 특성다항식의 근의 (7)에 의해 $p_A = p_{T_A}$이다.

거꾸로 $p_T = (-1)^n t^n$이면 [[consequences-of-cayley-hamilton|케일리–해밀턴의 따름정리]]의 (3)의 (iii)을 $\lambda = 0$에 쓴 마지막 문장에 의해 $T^n = o$이고, $n$은 자연수이므로 멱영사상의 정의에 의해 $T$는 멱영이다. 행렬에서 $p_A = (-1)^n t^n$이면 같은 항목의 (3)의 (ii)에 의해 $A^n = O$이므로 $A$는 멱영이다. 앞 문단과 합쳐 두 동치가 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[증명의 순서로 만든 ℝ³ 의 조르당 기저]
$N(x_1, x_2, x_3) = (x_2 + x_3, 0, 0)$이라 합시다. $N$은 영사상이 아니고 $N(N x) = N(x_2 + x_3, 0, 0) = 0$이므로 멱영지수가 $2$인 멱영사상입니다. 증명의 순서를 따라 갑니다. $X = \operatorname{Ran} N = \operatorname{span}(e_1)$이고 $N|_X$는 영사상이므로 $X$의 조르당 기저로 길이 $1$인 사슬 $e_1$ 하나를 잡을 수 있습니다. 끝 벡터 $e_1$의 원상으로 $Ne_2 = e_1$인 $e_2$를 덧붙여 사슬 $e_1, e_2$를 얻습니다. $\operatorname{Ker} N = \{x_2 + x_3 = 0\}$은 $2$차원이므로 $e_1$을 그 기저 $e_1, (0, 1, -1)$로 늘리고, $(0, 1, -1)$을 길이 $1$인 사슬로 둡니다. 첫 벡터 $e_1, (0, 1, -1)$은 핵의 기저이므로 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (2)에 의해 이어 붙인 열 $e_1, e_2, (0, 1, -1)$은 일차독립이고, 길이의 합이 $2 + 1 = 3$이므로 조르당 기저입니다. 원상으로 $e_2$ 대신 $(5, 1, 0)$을 잡아도($N(5, 1, 0) = e_1$) 조르당 기저 $e_1, (5, 1, 0), (0, 1, -1)$을 얻습니다. 조르당 기저는 하나로 정해지지 않습니다.
:::

:::example[멱영행렬을 조르당 행렬과 닮게 하는 행렬]
$A = \begin{pmatrix} 0 & 1 & 1 \\ 0 & 0 & 0 \\ 0 & 0 & 0 \end{pmatrix}$이면 $T_A$가 위 예시의 $N$입니다. 조르당 기저 $e_1, e_2, (0, 1, -1)$을 열로 하는 $Q = \begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 1 \\ 0 & 0 & -1 \end{pmatrix}$에 대하여 (2)의 $M$은 $(1, 2)$ 성분만 $1$인 조르당 행렬(블록 $J_2(0)$, $J_1(0)$)입니다. 실제로 $AQ$의 열은 $Ae_1 = 0$, $Ae_2 = e_1$, $A(0, 1, -1) = (1 - 1, 0, 0) = 0$이고, $QM$의 열은 $0$, $Q e_1 = e_1$, $0$이므로 $AQ = QM$이고 $A = QMQ^{-1}$입니다. 멱영지수 $2$는 가장 긴 사슬의 길이 $2$이고 $3$ 이하입니다((3)). 특성다항식은 $-t^3$입니다((4)).
:::

:::counterexample[길이가 모두 1 인 조르당 기저가 없는 멱영사상의 예]
위의 $N$에는 사슬의 길이가 모두 $1$인 조르당 기저가 없습니다. 그런 기저가 있으면 기저의 각 항이 길이 $1$인 사슬, 곧 [[jordan-chain|조르당 사슬]]의 (2)의 (iii)에 의해 $N$이 $0$으로 보내는 벡터이므로, [[linear-map-determined-by-basis|기저로 정해지는 선형사상]]의 (1)에 의해 $N = o$가 되어 $N(e_2) = e_1 \ne 0$에 어긋납니다. 실제로 (1)의 모임은 사슬이 $\dim \operatorname{Ker} N = 2$개이고 길이의 합이 $3$이므로, 길이가 $2$인 사슬이 하나 있습니다.
:::

## 확인 질문

:::check[2차원 공간 위의 멱영사상의 멱영지수는 무엇일 수 있는가?]
(3)에 의해 멱영지수는 $2$ 이하이므로 $1$이나 $2$입니다. $1$이면 영사상이고([[nilpotent-map|멱영사상]]의 (1)), $2$인 예로 $T_{J_2(0)}$가 있습니다($J_2(0) \ne O$이고 $J_2(0)J_2(0) = O$).
:::

:::check[4 × 4 멱영행렬 A 의 핵이 1차원이면 A 는 어떤 조르당 행렬과 닮는가?]
$J_4(0)$입니다. $T_A$의 조르당 기저 $(p, b)$를 하나 잡으면([[nilpotent-map|멱영사상]]의 (5)의 (i), (1)), 그 첫 벡터의 열은 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (3)에 의해 일차독립이고 [[jordan-chain|조르당 사슬]]의 (1)의 (iii)에 의해 모든 항이 $1$차원인 핵 $\operatorname{Ker} T_A$에 듭니다. [[independent-and-spanning-bounds|일차독립·생성하는 열의 길이]]의 (1)에 의해 사슬의 개수 $r$은 $1$ 이하이고, (2)에 의해 $r \ge 1$, $p_1 = 4$입니다. (2)와 [[jordan-block|조르당 블록과 조르당 행렬]]의 (3)의 (i)에 의해 그 이어 붙인 열 $c$에서 $[T_A]_c = J_4(0)$이고, $c$를 열로 하는 행렬 $Q$에 대하여 [[change-of-basis-and-similarity|기저 변환과 닮은 행렬]]의 (7)에 의해 $J_4(0) = Q^{-1}AQ$입니다. (3)에 의해 멱영지수는 $4$입니다.
:::
