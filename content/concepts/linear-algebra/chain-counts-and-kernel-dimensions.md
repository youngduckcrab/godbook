---
title: 조르당 사슬의 길이별 개수
title_en: Numbers of Jordan Chains of Each Length
aliases: [조르당 사슬의 길이의 유일성, 점 그림, 사슬 길이의 셈, dot diagram, uniqueness of Jordan chain lengths, number of Jordan blocks of each size]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 유한차원 벡터공간 위의 선형사상 N 의 조르당 기저에서, N 의 k 제곱의 계수는 각 사슬의 길이에서 k 를 뺀 것(음수이면 0)의 합이다. 그래서 길이가 k 이상인 사슬의 개수는 N 의 k 제곱과 k − 1 제곱의 핵의 차원의 차이고, 길이가 정확히 k 인 사슬의 개수는 k − 1, k, k + 1 제곱의 핵의 차원으로 정해진다. 따라서 멱영사상의 조르당 기저의 사슬의 개수와 길이별 개수는 기저를 어떻게 잡든 같다. 셈의 준비로 0 과 1 로 된 열의 합이 1 인 항의 개수라는 것을 둔다.
requires: [set, subset, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, mathematical-induction, even-and-odd, prime-number, well-ordering-principle, real-number-arithmetic, real-function-space, vector-space, subspace, finite-sum-of-vectors, linear-combination-and-span, linear-independence, basis, basis-iff-independent-and-spanning, dimension, dimension-of-subspace, linear-map, linear-map-examples, linear-maps-form-a-vector-space, kernel-and-range, rank-and-nullity, rank-nullity-theorem, independent-subspaces, concatenating-bases, matrix, matrix-vector-product, matrix-of-a-linear-map, matrix-in-bases, power-of-linear-map, jordan-block, nilpotent-map, jordan-chain, independence-of-jordan-chains, jordan-basis-of-nilpotent-map]
proof: full
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, 4.3 Dot diagrams. Uniqueness of the Jordan canonical form, pp.269–271; 4.4 Computing a Jordan canonical basis, p.271; 5.1 Remarks about computing Jordan canonical basis, p.273"
    checked: original
    note: "출처 4.3절(pp.269–271)은 사슬마다 한 열을 두고 첫째 줄에 첫 벡터를 놓되 긴 사슬을 왼쪽에 두는 점 그림(dot diagram)을 그리고, A^k 가 점 그림의 위 k 줄을 지운다는 것을 'it is not hard to see' 라고 적은 뒤, k 번째 줄의 점의 개수가 핵의 차원으로 정해지므로 점 그림, 따라서 블록의 순서를 정했을 때의 조르당 표준형이 하나로 정해진다고 결론짓는다. 이 항목의 (2)는 'A^k 가 위 k 줄을 지운다' 를 계수의 식으로 증명한 것이고, (3)의 '길이가 k 이상인 사슬의 개수' 는 점 그림의 k 번째 줄의 점의 개수이며, (5)는 점 그림의 유일성을 길이별 개수가 같다는 꼴로 진술한 것이다. 이 항목은 사슬을 길이 순서로 늘어놓지 않고 모든 k 에서 개수를 비교한다. 출처 p.271 은 둘째 줄의 점의 개수를 dim Ker(A²) − dim Ker A 로, k 번째 줄의 점의 개수를 dim Ker(A^k) − dim Ker(A^{k+1}) 로 적는다(쪽 그림으로 대조했다). 뒤의 식은 k = 2 에서 앞의 식과 맞지 않고, A^k 의 핵은 A^{k+1} 의 핵에 포함되므로 0 이하인 수이다. 맞는 식은 (3)의 dim Ker N^k − dim Ker N^{k−1} 이고, 출처 4.4절(p.271)이 'dim Ker A gives us the number of dots in the top row, dim Ker A² − dim Ker A the number of dots in the next row' 라고 다시 적는 것과 맞는다. 출처는 길이가 정확히 k 인 사슬의 개수를 핵의 차원의 식으로 적지 않고, 4.4절(p.271)에서 점 그림을 알면 'how many cycles should be there, and what is the length of each cycle' 를 안다고 적는다. (4)는 그것을 이웃한 두 줄의 점의 개수의 차로 식으로 쓴 것이다. 출처 p.270 의 그림 1 은 길이 5, 3, 2, 2, 1, 1 인 사슬의 점 그림(줄마다 점 6, 4, 2, 1, 1 개)이고, 본문은 그 그림을 '2 cycles of length 1' 이라 적은 뒤 'Three cycles of length 1 correspond to two zero entries' 라고 적는다(그림에서 길이 1 인 사슬은 두 개다). 출처 5.1절(p.273)은 일반화된 고유공간을 계산할 때 Ker(A − λI)^k 의 차원(또는 (A − λI)^k 의 계수)만 따라가면 된다고 적는다. 확인 질문 'k 가 커질 때 dim Ker N^k 가 늘어나는 폭이 커질 수 있는가?' 는 점 그림이 아래 줄로 갈수록 점이 늘지 않게 그려지는 것(긴 사슬을 왼쪽에 둔다, p.270)과 같은 사실을 묻는다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, III Nilpotence, III.2 Strings 의 th:NilMapHasStrBas 와 그 증명, src/jc/jc3.tex:998–1115; 그 뒤의 문단, src/jc/jc3.tex:1126–1130; III.2 연습문제, src/jc/jc3.tex:1341–1431, 1505–1515, 1990–1992, 2166–2172; IV Jordan Form, IV.2 Jordan Canonical Form 의 ex:FullNilpotentCase, src/jc/jc4.tex:2007–2119; IV.2 연습문제, src/jc/jc4.tex:3493–3506"
    checked: original
    note: "Hefferon 의 5장은 스칼라를 복소수로 둔다. 이 항목은 실수에서 진술한다. th:NilMapHasStrBas(jc3.tex:998–1002)는 멱영 변환에 t-string basis 가 있고 'the number and the length of the strings is determined by t' 라고 진술한다. 증명(jc3.tex:1033–1115)은 멱영지수에 대한 귀납이고, R(t) 의 string basis 의 개수와 길이는 귀납 가정으로 t 에 의해 정해진다고 하며, 새로 넣는 핵의 벡터의 개수가 dim N(t) − dim(R(t) ∩ N(t)) 로 정해진다고 적는다(jc3.tex:1075–1080). 이 항목의 (5)는 그 '정해진다' 를 핵의 차원의 식 (3), (4)로 증명한 것이다. 그 뒤의 문단(jc3.tex:1126–1130)은 멱영행렬이 두 canonical form 과 닮으면 두 행렬은 블록의 순서만 다르다고 적는다. III.2 연습문제(jc3.tex:1341–1344)는 string basis 세 개(길이 2, 2 와 3, 1, 1, 1 과 3)마다 거듭제곱의 상과 핵의 차원을 구하게 하고, 연습문제(jc3.tex:1990–1992)는 멱영지수가 4 인 T 의 T³ 의 상의 차원을 묻는다. 둘 다 (2)를 구체적인 경우에 쓰는 물음이다. 예시 '블록이 J₂(0), J₃(0), J₁(0) 인 조르당 행렬에서 읽은 핵의 차원'은 앞의 연습문제(jc3.tex:1341–1344)와 같은 발상이다(사슬의 길이 2, 3, 1 에서 거듭제곱의 핵의 차원을 구한다). 원본에서 % 로 주석 처리되어 인쇄되지 않는 연습문제(jc3.tex:2166–2172)는 canonical form 의 크기가 k + 1 인 블록의 개수를 2·nullity(T^k) − nullity(T^{k+1}) − nullity(T^{k−1}) 로 적는다. (4)에 의하면 이 식은 크기가 k 인 블록의 개수이다(J₂(0) 에서 k = 1 이면 그 식은 2 − 2 − 0 = 0 이지만 크기가 2 인 블록은 하나다). IV.2 의 ex:FullNilpotentCase(jc4.tex:2007–2119)는 4 × 4 행렬에서 (T − 4I)^p 의 핵의 차원 2, 3, 4 가 늘어나는 모양으로 string 의 길이가 3, 1 임을 읽는다. 예시 '계수로 사슬의 길이를 읽는 5 × 5 멱영행렬'은 같은 발상이고, III.2 연습문제(jc3.tex:1505–1515, 대각성분과 그 아래가 0 인 5 × 5 행렬의 canonical form 을 구하게 하고 풀이는 거듭제곱의 핵을 표로 계산한다)도 같은 발상이다. IV.2 연습문제(jc4.tex:3493–3506)는 거듭제곱의 nullity 들이 주어진 5 × 5 행렬의 Jordan form 을 묻는다. 확인 질문 '7차원 공간 위의 멱영사상 N 에서 dim Ker N, dim Ker N², dim Ker N³, dim Ker N⁴ 가 차례로 3, 5, 6, 7 이면 조르당 기저의 사슬의 길이는 무엇인가?'는 같은 발상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(J₂(0) ⊕ J₁(0) 으로 길이별 개수 공식 대입, Treil L12478 오식, V = {0} 의 경계). 독립 검토 없음."
added: 2026-11-28
---

:::statement
$V$가 [[dimension|유한차원]] [[vector-space|벡터공간]]이고 $N \in L(V, V)$라 하자. $L(V, V)$는 [[linear-maps-form-a-vector-space|선형사상의 공간]]의 것이고, 거듭제곱 $N^k$는 [[power-of-linear-map|선형사상과 행렬의 거듭제곱]]의 것이며, 계수 $\operatorname{rank}$와 핵·상의 차원은 [[rank-and-nullity|계수와 퇴화차수]]의 것이다. $N$의 사슬의 모임, 그 사슬의 개수와 길이, 이어 붙인 열, $N$의 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것이다. 생성은 [[linear-combination-and-span|일차결합과 생성]], 부분공간의 열의 합과 일차독립은 [[independent-subspaces|일차독립인 부분공간들]], 원소의 개수 $|X|$는 [[number-of-elements-is-unique|원소의 개수]]의 것이다. $N$이 [[nilpotent-map|멱영사상]]이면 [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (1)에 의해 $N$의 조르당 기저가 있다.

$N$의 조르당 기저라 하면 이어 붙인 열이 $V$의 [[basis|기저]]인 $N$의 사슬의 모임 $(p, b)$이고, 그 사슬의 개수를 $r \ge 0$, 길이의 열을 $p_1, \dots, p_r$, $i$번째 사슬을 $b_{i,1}, \dots, b_{i,p_i}$로 쓴다(빈 모임이면 $r = 0$). $0$ 이상인 정수 $k$와 $i \in \{1, \dots, r\}$에 대하여 정수 $q^{(k)}_i$를 $p_i > k$이면 $p_i - k$, $p_i \le k$이면 $0$으로 정하고, $q^{(k)}_1, \dots, q^{(k)}_r$을 길이 $r$인 정수의 열로 본다. 자연수 $k$에 대하여 길이가 $k$ 이상인 사슬의 번호의 집합과 길이가 정확히 $k$인 사슬의 번호의 집합을
$$
\begin{aligned}
P_{\ge k} &= \{i \in \{1, \dots, r\} : p_i \ge k\}, \\
P_{=k} &= \{i \in \{1, \dots, r\} : p_i = k\}
\end{aligned}
$$
로 쓴다.

1. (0과 1로 된 열의 합) $l \ge 0$이 정수이고 $\varepsilon_1, \dots, \varepsilon_l$이 모든 항이 $0$ 또는 $1$인 실수의 열이면, $E(\varepsilon) = \{i \in \{1, \dots, l\} : \varepsilon_i = 1\}$은 [[finite-set|유한집합]]이고 $\varepsilon_1 + \cdots + \varepsilon_l = |E(\varepsilon)|$이다. 왼쪽은 [[finite-sum-of-vectors|실수의 합]]이다.
2. (거듭제곱의 상과 계수) $(p, b)$가 $N$의 조르당 기저이고 $k \ge 0$이 정수라 하자.
   - (i) $\dim V = p_1 + \cdots + p_r$이다($r = 0$이면 $V = \{0_V\}$이고 $\dim V = 0$이다).
   - (ii) $r \ge 1$이고 $U_i = \operatorname{span}(b_{i,1}, \dots, b_{i,q^{(k)}_i})$($i$번째 사슬의 처음 $q^{(k)}_i$개의 생성. $q^{(k)}_i = 0$이면 $\{0_V\}$)라 하면, 부분공간들 $U_1, \dots, U_r$은 일차독립이고 $\operatorname{Ran} N^k = U_1 + \cdots + U_r$이다.
   - (iii) $\operatorname{rank} N^k = q^{(k)}_1 + \cdots + q^{(k)}_r$이고 $\dim \operatorname{Ker} N^k = \dim V - \operatorname{rank} N^k$이다. 특히 $\operatorname{rank} N^0 = \dim V$이고 $\dim \operatorname{Ker} N^0 = 0$이다.
3. (길이가 $k$ 이상인 사슬의 개수) $(p, b)$가 $N$의 조르당 기저이고 $k$가 자연수이면
   $$
   \begin{aligned}
   |P_{\ge k}| &= \operatorname{rank} N^{k-1} \\
   &\quad - \operatorname{rank} N^k \\
   &= \dim \operatorname{Ker} N^k \\
   &\quad - \dim \operatorname{Ker} N^{k-1}
   \end{aligned}
   $$
   이다. 특히 $k = 1$이면 $r = \dim \operatorname{Ker} N$이다.
4. (길이가 정확히 $k$인 사슬의 개수) $(p, b)$가 $N$의 조르당 기저이고 $k$가 자연수이면
   $$
   \begin{aligned}
   |P_{=k}| &= 2 \dim \operatorname{Ker} N^k \\
   &\quad - \dim \operatorname{Ker} N^{k-1} \\
   &\quad - \dim \operatorname{Ker} N^{k+1} \\
   &= \operatorname{rank} N^{k-1} \\
   &\quad - 2 \operatorname{rank} N^k \\
   &\quad + \operatorname{rank} N^{k+1}
   \end{aligned}
   $$
   이다.
5. (길이별 개수의 유일성) $(p, b)$가 사슬 $r$개로 된 $N$의 조르당 기저라 하자. $V'$이 유한차원 벡터공간, $N' \in L(V', V')$이고 $(p', b')$이 사슬 $r'$개로 된 $N'$의 조르당 기저라 하자. 모든 자연수 $k$에서 $\dim \operatorname{Ker} N^k = \dim \operatorname{Ker} N'^k$이면, $r = r'$이고 모든 자연수 $k$에서 $|P_{=k}| = |P'_{=k}|$, $|P_{\ge k}| = |P'_{\ge k}|$이다. 여기서 $P'_{\ge k}$, $P'_{=k}$는 $(p', b')$에 대해 같은 방법으로 정한 집합이다. 특히 $V' = V$, $N' = N$이면 가정이 성립하므로, $N$의 두 조르당 기저는 사슬의 개수가 같고 모든 자연수 $k$에서 길이가 $k$인 사슬의 개수가 같다.
:::

:::english
Let $V$ be a finite-dimensional vector space and $N \in L(V, V)$. Here $L(V, V)$ is as in the entry on spaces of linear maps, the powers $N^k$ are as in the entry on powers of linear maps and matrices, and rank and the dimensions of kernels and ranges are as in the entry on rank and nullity. Collections of chains of $N$, their numbers of chains and lengths, concatenated sequences, and Jordan bases of $N$ are as in the entry on Jordan chains. Span is as in the entry on linear combinations and span, sums and independence of sequences of subspaces are as in the entry on independent subspaces, and the number of elements $|X|$ is as in its entry. If $N$ is nilpotent, then by (1) of the entry on Jordan bases of nilpotent maps, $N$ has a Jordan basis.

A Jordan basis of $N$ means a collection $(p, b)$ of chains of $N$ whose concatenated sequence is a basis of $V$; we write $r \ge 0$ for its number of chains, $p_1, \dots, p_r$ for the sequence of lengths, and $b_{i,1}, \dots, b_{i,p_i}$ for the $i$th chain ($r = 0$ for the empty collection). For an integer $k \ge 0$ and $i \in \{1, \dots, r\}$, define the integer $q^{(k)}_i$ to be $p_i - k$ if $p_i > k$ and $0$ if $p_i \le k$, and regard $q^{(k)}_1, \dots, q^{(k)}_r$ as a sequence of integers of length $r$. For a natural number $k$, we write the sets of indices of chains of length at least $k$ and of length exactly $k$ as
$$
\begin{aligned}
P_{\ge k} &= \{i \in \{1, \dots, r\} : p_i \ge k\}, \\
P_{=k} &= \{i \in \{1, \dots, r\} : p_i = k\}.
\end{aligned}
$$

1. (Sum of a sequence of zeros and ones) If $l \ge 0$ is an integer and $\varepsilon_1, \dots, \varepsilon_l$ is a sequence of real numbers each of which is $0$ or $1$, then $E(\varepsilon) = \{i \in \{1, \dots, l\} : \varepsilon_i = 1\}$ is a finite set and $\varepsilon_1 + \cdots + \varepsilon_l = |E(\varepsilon)|$. The left side is a sum of real numbers.
2. (Ranges and ranks of powers) Let $(p, b)$ be a Jordan basis of $N$ and $k \ge 0$ an integer.
   - (i) $\dim V = p_1 + \cdots + p_r$ (if $r = 0$, then $V = \{0_V\}$ and $\dim V = 0$).
   - (ii) If $r \ge 1$ and $U_i = \operatorname{span}(b_{i,1}, \dots, b_{i,q^{(k)}_i})$ (the span of the first $q^{(k)}_i$ terms of the $i$th chain; $\{0_V\}$ if $q^{(k)}_i = 0$), then the subspaces $U_1, \dots, U_r$ are linearly independent and $\operatorname{Ran} N^k = U_1 + \cdots + U_r$.
   - (iii) $\operatorname{rank} N^k = q^{(k)}_1 + \cdots + q^{(k)}_r$ and $\dim \operatorname{Ker} N^k = \dim V - \operatorname{rank} N^k$. In particular, $\operatorname{rank} N^0 = \dim V$ and $\dim \operatorname{Ker} N^0 = 0$.
3. (Number of chains of length at least $k$) If $(p, b)$ is a Jordan basis of $N$ and $k$ is a natural number, then
   $$
   \begin{aligned}
   |P_{\ge k}| &= \operatorname{rank} N^{k-1} \\
   &\quad - \operatorname{rank} N^k \\
   &= \dim \operatorname{Ker} N^k \\
   &\quad - \dim \operatorname{Ker} N^{k-1}.
   \end{aligned}
   $$
   In particular, for $k = 1$, $r = \dim \operatorname{Ker} N$.
4. (Number of chains of length exactly $k$) If $(p, b)$ is a Jordan basis of $N$ and $k$ is a natural number, then
   $$
   \begin{aligned}
   |P_{=k}| &= 2 \dim \operatorname{Ker} N^k \\
   &\quad - \dim \operatorname{Ker} N^{k-1} \\
   &\quad - \dim \operatorname{Ker} N^{k+1} \\
   &= \operatorname{rank} N^{k-1} \\
   &\quad - 2 \operatorname{rank} N^k \\
   &\quad + \operatorname{rank} N^{k+1}.
   \end{aligned}
   $$
5. (Uniqueness of the numbers of chains of each length) Let $(p, b)$ be a Jordan basis of $N$ with $r$ chains. Let $V'$ be a finite-dimensional vector space, $N' \in L(V', V')$, and $(p', b')$ a Jordan basis of $N'$ with $r'$ chains. If $\dim \operatorname{Ker} N^k = \dim \operatorname{Ker} N'^k$ for every natural number $k$, then $r = r'$ and $|P_{=k}| = |P'_{=k}|$ and $|P_{\ge k}| = |P'_{\ge k}|$ for every natural number $k$, where $P'_{\ge k}$ and $P'_{=k}$ are the sets defined in the same way for $(p', b')$. In particular, if $V' = V$ and $N' = N$, the hypothesis holds, so any two Jordan bases of $N$ have the same number of chains and, for every natural number $k$, the same number of chains of length $k$.
:::

## 직관

상자를 쌓은 더미가 여러 개 있다고 합시다. 더미 하나가 사슬 하나이고, 맨 아래 상자가 첫 벡터, 맨 위 상자가 끝 벡터입니다. $N$을 한 번 적용하는 것은 사슬마다 모든 벡터를 한 칸 아래로 내리고 첫 벡터를 없애는 일이므로, 상에 남는 것은 각 더미에서 맨 위 상자 하나씩을 치운 모양입니다. $k$번 적용하면 각 더미에서 $k$개씩 치우고, 높이가 $k$ 이하인 더미는 다 사라집니다. 남은 상자의 수가 $\operatorname{rank} N^k$이고, 그것이 (2)의 $q^{(k)}_1 + \cdots + q^{(k)}_r$입니다.

$k$번째에 치우는 상자는 그때까지 남아 있는 더미마다 하나씩이고, $k$번째에 아직 상자가 남은 더미는 높이가 $k$ 이상인 더미입니다. 그래서 $\operatorname{rank} N^{k-1} - \operatorname{rank} N^k$는 길이가 $k$ 이상인 사슬의 개수입니다((3)). 비유에서 "높이가 $k$ 이상인 모든 더미"가 진술의 집합 $P_{\ge k}$에 해당합니다. 길이가 $k$ 이상인 개수에서 $k + 1$ 이상인 개수를 빼면 길이가 정확히 $k$인 개수입니다((4)).

계수와 핵의 차원은 사슬을 어떻게 골랐는지와 상관없이 $N$만으로 정해지는 수입니다. 그래서 위의 개수들도 조르당 기저를 어떻게 잡든 같습니다((5)). 비유가 맞지 않는 곳도 있습니다. 상에 남는 벡터는 "치우고 남은 상자" 자체가 아니라 그 상자들이 생성하는 부분공간이고, 남은 벡터들이 일차독립이라는 것은 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]이 따로 보장합니다.

## 증명

:::idea
$N^k$은 각 사슬의 생성을 그 사슬의 처음 몇 개의 생성으로 옮기므로, 상 $\operatorname{Ran} N^k$는 잘라 내고 남은 사슬들의 생성의 합이고 그 차원은 남은 길이의 합이다. 이웃한 두 지수에서 남은 길이의 차는 사슬마다 $0$이나 $1$이므로, 그 합은 차가 $1$인 사슬의 개수이다.
:::

:::hint
$\operatorname{Ran} N^k$의 원소는 $v \in V$의 $N^k v$입니다. $v$를 사슬마다의 생성의 원소의 합으로 쓰고 $N^k$을 적용해 보십시오. 각 조각은 [[jordan-chain|조르당 사슬]]의 (3)의 (ii)로 어디에 가는지 압니다.
:::

:::hint
$q^{(k-1)}_i - q^{(k)}_i$를 $p_i > k$, $p_i = k$, $p_i < k$의 세 경우로 계산해 보십시오.
:::

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z8), (L1)–(L3)으로 인용하고, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다. 정수는 실수이고([[real-number-arithmetic|실수의 계산 법칙]]의 (K7)), 실수의 계산은 그 항목의 (K1)–(K12)로 한다. [[jordan-chain|조르당 사슬]]을 "사슬 항목", [[independence-of-jordan-chains|조르당 사슬의 일차독립]]을 "독립 항목"이라 부른다.

**(1).** $0$ 이상인 정수 $l$에 대하여 다음 명제를 $S(l)$이라 하자.

> $S(l)$: 모든 항이 $0$ 또는 $1$인 길이 $l$인 모든 실수의 열 $\varepsilon$에 대하여, $E(\varepsilon) = \{i \in \{1, \dots, l\} : \varepsilon_i = 1\}$은 원소를 $\varepsilon_1 + \cdots + \varepsilon_l$개 갖는다(특히 이 합은 $0$ 이상인 정수이다).

[[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 모든 $l \ge 0$에서 $S(l)$을 보인다.

기초 단계 $S(0)$: [[finite-sum-of-vectors|벡터의 유한 합]]의 정의에 의해 빈 열의 합은 $0$이다. [[finite-set|유한집합]]의 (F1)에 의해 $\{1, \dots, 0\} = \emptyset$이므로 $E(\varepsilon) = \emptyset$이고, (F2)에 의해 $\emptyset$은 원소를 $0$개 갖는다.

귀납 단계: $l \ge 0$이고 $S(l)$이 참이라 하자. $\varepsilon$이 모든 항이 $0$ 또는 $1$인 길이 $l + 1$인 실수의 열이고 $\varepsilon'$이 그 처음 $l$개라 하자. $\varepsilon'$의 항도 모두 $0$ 또는 $1$이므로 귀납 가정에 의해 $s' = \varepsilon'_1 + \cdots + \varepsilon'_l$은 $0$ 이상인 정수이고 $E(\varepsilon')$은 원소를 $s'$개 갖는다. 합의 정의에 의해 $\varepsilon_1 + \cdots + \varepsilon_{l+1} = s' + \varepsilon_{l+1}$이다. (F1)에 의해 $\{1, \dots, l+1\} = \{1, \dots, l\} \cup \{l + 1\}$이고, $i \le l$이면 $\varepsilon_i = \varepsilon'_i$이므로 $E(\varepsilon)$의 원소 가운데 $l$ 이하인 것들의 집합은 $E(\varepsilon')$이다.

- $\varepsilon_{l+1} = 0$이면 (L3)에 의해 $0 \ne 1$이므로 $l + 1 \notin E(\varepsilon)$이고 $E(\varepsilon) = E(\varepsilon')$이다. 이 집합은 원소를 $s' = s' + 0$개 갖는다.
- $\varepsilon_{l+1} = 1$이면 $E(\varepsilon) = E(\varepsilon') \cup \{l + 1\}$이다. $E(\varepsilon') \subseteq \{1, \dots, l\}$이고 (F1)에 의해 $l + 1 \notin \{1, \dots, l\}$이므로 $l + 1 \notin E(\varepsilon')$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $E(\varepsilon)$은 원소를 $s' + 1$개 갖고, $s' + 1$은 $0$ 이상인 정수이다.

두 경우 모두 $E(\varepsilon)$은 원소를 $s' + \varepsilon_{l+1}$개 가지므로 $S(l + 1)$이 참이다. 따라서 모든 $l \ge 0$에서 $S(l)$이 참이고, [[number-of-elements-is-unique|원소의 개수]]의 정의에 의해 $E(\varepsilon)$은 유한집합이며 $|E(\varepsilon)| = \varepsilon_1 + \cdots + \varepsilon_l$이다.

**(2).** $(p, b)$의 이어 붙인 열을 $c$라 하자. 그 길이는 [[concatenating-bases|이어 붙인 기저]]의 (2)의 $s_r = p_1 + \cdots + p_r$이다($r = 0$이면 $c$는 빈 열이고 $s_0 = 0$이다).

(i) $c$는 $V$의 기저이므로 [[dimension|유한차원과 차원]]의 (2)에 의해 $\dim V = p_1 + \cdots + p_r$이다. $r = 0$이면 [[basis|기저]]의 (Q1)에 의해 $V = \{0_V\}$이고 $\dim V = 0$이다.

(ii) $r \ge 1$이라 하자. 먼저 $0 \le q^{(k)}_i \le p_i$이다. $p_i > k$이면 $q^{(k)}_i = p_i - k$이고 (Z7)에 의해 $0 < p_i - k$이며, $k \ge 0$이므로 (Z7)에 의해 $p_i - k \le p_i$이다. $p_i \le k$이면 $q^{(k)}_i = 0$이고 $p_i$는 자연수이므로 (Z8)과 (Z1)에 의해 $0 < 1 \le p_i$이다.

각 $i$에서 $i$번째 사슬 $\mathcal{B}_i = b_{i,1}, \dots, b_{i,p_i}$는 $N$의 조르당 사슬이다. 사슬 항목의 (3)의 (ii)를 $\mathcal{B}_i$와 지수 $k$에 쓰면, $k < p_i$이면 $\{N^k x : x \in \operatorname{span}(\mathcal{B}_i)\} = \operatorname{span}(b_{i,1}, \dots, b_{i,p_i - k})$이고 $k \ge p_i$이면 이 집합은 $\{0_V\}$이다. 앞의 경우 $p_i - k = q^{(k)}_i$이고, 뒤의 경우 $q^{(k)}_i = 0$이며 [[linear-combination-and-span|일차결합과 생성]]의 정의에 의해 빈 열의 생성은 $\{0_V\}$이다. 따라서 (Z5)에 의해 모든 $i$에서
$$
U_i = \{N^k x : x \in \operatorname{span}(\mathcal{B}_i)\}
$$
이다. 이것을 (가)라 하자.

$c$는 기저이므로 [[basis-iff-independent-and-spanning|기저의 판정]]에 의해 일차독립이고 $V$를 생성한다. 독립 항목의 (3)에 의해 첫 벡터의 열 $b_{1,1}, \dots, b_{r,1}$은 일차독립이다. 독립 항목의 (1)의 (i)을 $q_i = q^{(k)}_i$에 쓰면 부분공간들 $U_1, \dots, U_r$은 일차독립이다.

$\operatorname{Ran} N^k \subseteq U_1 + \cdots + U_r$: $y \in \operatorname{Ran} N^k$이면 [[kernel-and-range|핵과 상]]의 정의에 의해 $y = N^k v$인 $v \in V$가 있다. 사슬 항목의 (4)의 (iii)에 의해 $V = \operatorname{span}(c) = \operatorname{span}(\mathcal{B}_1) + \cdots + \operatorname{span}(\mathcal{B}_r)$이므로, [[independent-subspaces|일차독립인 부분공간들]]의 합의 정의에 의해 모든 $i$에서 $w_i \in \operatorname{span}(\mathcal{B}_i)$이고 $v = w_1 + \cdots + w_r$인 길이 $r$인 열 $w$가 있다. [[power-of-linear-map|거듭제곱]]의 정의에 의해 $N^k \in L(V, V)$이므로 [[linear-map|선형사상]]의 (T4)에 의해 $y = N^k w_1 + \cdots + N^k w_r$이다. (가)에 의해 각 $N^k w_i$는 $U_i$에 드므로, 합의 정의에 의해 $y \in U_1 + \cdots + U_r$이다.

$U_1 + \cdots + U_r \subseteq \operatorname{Ran} N^k$: (가)에 의해 각 $U_i$의 원소는 $N^k$의 값이므로 $U_i \subseteq \operatorname{Ran} N^k$이다. 핵과 상의 (1)에 의해 $\operatorname{Ran} N^k$는 부분공간이므로 일차독립인 부분공간들의 (1)에 의해 $U_1 + \cdots + U_r \subseteq \operatorname{Ran} N^k$이다.

(iii) $r \ge 1$이면 (ii)와 독립 항목의 (1)의 (iii)에 의해 $\operatorname{Ran} N^k = U_1 + \cdots + U_r$은 유한차원이고 그 차원은 $q^{(k)}_1 + \cdots + q^{(k)}_r$이다. $r = 0$이면 (i)에 의해 $V = \{0_V\}$이고, $\operatorname{Ran} N^k$는 [[subspace|부분공간]]이므로 (S1)에 의해 $0_V$를 가져 $\operatorname{Ran} N^k = \{0_V\}$이며, 유한차원과 차원의 (3)에 의해 그 차원은 $0$, 곧 빈 열의 합이다. 어느 경우든 [[rank-and-nullity|계수와 퇴화차수]]의 정의에 의해 $\operatorname{rank} N^k = q^{(k)}_1 + \cdots + q^{(k)}_r$이다. [[rank-nullity-theorem|계수–퇴화차수 정리]]에 의해 $\dim \operatorname{Ker} N^k + \operatorname{rank} N^k = \dim V$이므로 $\dim \operatorname{Ker} N^k = \dim V - \operatorname{rank} N^k$이다.

$k = 0$이면 모든 $i$에서 $p_i > 0$이므로 $q^{(0)}_i = p_i$이고, (i)에 의해 $\operatorname{rank} N^0 = p_1 + \cdots + p_r = \dim V$, $\dim \operatorname{Ker} N^0 = 0$이다.

**(3).** $k$가 자연수이므로 (Z1)에 의해 $k \ge 1$이고 (Z7)에 의해 $k - 1 \ge 0$이다. 각 $i \in \{1, \dots, r\}$에서 $\varepsilon_i = q^{(k-1)}_i - q^{(k)}_i$로 두고 (Z5)에 의해 세 경우로 나눈다. (L3)에 의해 $k - 1 < k < k + 1$이다.

- $p_i > k$: (Z6)에 의해 $p_i > k - 1$이므로 $q^{(k-1)}_i = p_i - (k - 1) = p_i - k + 1$이고 $q^{(k)}_i = p_i - k$이다. 따라서 $\varepsilon_i = 1$이다.
- $p_i = k$: $p_i > k - 1$이므로 $q^{(k-1)}_i = k - (k - 1) = 1$이고, $p_i \le k$이므로 $q^{(k)}_i = 0$이다. 따라서 $\varepsilon_i = 1$이다.
- $p_i < k$: (Z1)에 의해 $p_i + 1 \le k$이고 (Z7)에 의해 $p_i \le k - 1$이므로 $q^{(k-1)}_i = 0$이다. (Z6)에 의해 $p_i \le k$이므로 $q^{(k)}_i = 0$이다. 따라서 $\varepsilon_i = 0$이다.

그래서 $\varepsilon$은 모든 항이 $0$ 또는 $1$인 길이 $r$인 실수의 열이다. 또 $\varepsilon_i = 1$인 것은 정확히 $p_i \ge k$일 때이다. 앞의 두 경우에는 $p_i \ge k$이고, 셋째 경우에는 (L1)에 의해 $p_i \ge k$가 아니며 (L3)에 의해 $\varepsilon_i = 0 \ne 1$이기 때문이다. (1)에 의해
$\varepsilon_1 + \cdots + \varepsilon_r = |P_{\ge k}|$이다. 한편 모든 $i$에서 $\varepsilon_i + q^{(k)}_i = q^{(k-1)}_i$이므로, 벡터의 유한 합의 (H3)을 $\mathbb{R}$에서 두 열 $\varepsilon$, $q^{(k)}$에 쓰고 (2)의 (iii)을 지수 $k - 1$과 $k$에 쓰면
$$
\begin{aligned}
\operatorname{rank} N^{k-1} &= q^{(k-1)}_1 + \cdots + q^{(k-1)}_r \\
&= (\varepsilon_1 + \cdots + \varepsilon_r) \\
&\quad + \operatorname{rank} N^k
\end{aligned}
$$
이다($r = 0$이어도 세 합이 모두 빈 합 $0$이므로 성립한다). 따라서 $|P_{\ge k}| = \operatorname{rank} N^{k-1} - \operatorname{rank} N^k$이다. (2)의 (iii)에 의해
$$
\begin{aligned}
&\dim \operatorname{Ker} N^k - \dim \operatorname{Ker} N^{k-1} \\
&\quad = (\dim V - \operatorname{rank} N^k) \\
&\qquad - (\dim V - \operatorname{rank} N^{k-1}) \\
&\quad = \operatorname{rank} N^{k-1} - \operatorname{rank} N^k
\end{aligned}
$$
이다.

$k = 1$이면 각 $p_i$는 자연수이므로 (Z1)에 의해 $p_i \ge 1$이고, $\{i \in \{1, \dots, r\} : p_i \ge 1\} = \{1, \dots, r\}$은 (F2)에 의해 원소를 $r$개 갖는다. (2)의 (iii)에 의해 $\dim \operatorname{Ker} N^0 = 0$이므로 $r = \dim \operatorname{Ker} N^1 - 0 = \dim \operatorname{Ker} N$이다(거듭제곱의 (1)에 의해 $N^1 = N$).

**(4).** $X = P_{\ge k}$, $Y = P_{\ge k+1}$이라 하자. $p_i \ge k + 1$이면 $k < k + 1$((L3))과 (Z6)에 의해 $p_i \ge k$이므로 $Y \subseteq X$이다. $X \subseteq \{1, \dots, r\}$이고 $\{1, \dots, r\}$은 (F2)에 의해 원소를 $r$개 가지므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 $X$는 유한집합이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $|X - Y| = |X| - |Y|$이다.

$X - Y = P_{=k}$이다. $p_i = k$이면 $p_i \ge k$이고, $p_i < k + 1$이므로 (L1)에 의해 $p_i \ge k + 1$이 아니다. 거꾸로 $p_i \ge k$이고 $p_i \ge k + 1$이 아니면 (Z5)에 의해 $p_i < k + 1$이고, (Z1)에 의해 $p_i + 1 \le k + 1$, (Z7)에 의해 $p_i \le k$이므로 (L2)에 의해 $p_i = k$이다.

$k + 1$도 자연수이므로 (3)을 $k$와 $k + 1$에 쓰면
$$
\begin{aligned}
|X| &= \dim \operatorname{Ker} N^k - \dim \operatorname{Ker} N^{k-1} \\
&= \operatorname{rank} N^{k-1} - \operatorname{rank} N^k, \\
|Y| &= \dim \operatorname{Ker} N^{k+1} - \dim \operatorname{Ker} N^k \\
&= \operatorname{rank} N^k - \operatorname{rank} N^{k+1}
\end{aligned}
$$
이다. 두 식을 빼면 (4)의 두 등식이 나온다.

**(5).** (2)의 (iii)을 $N$과 $N'$에 쓰면 $\dim \operatorname{Ker} N^0 = 0 = \dim \operatorname{Ker} N'^0$이므로, 가정과 합쳐 $0$ 이상인 모든 정수 $k$에서 $\dim \operatorname{Ker} N^k = \dim \operatorname{Ker} N'^k$이다. (3)의 $k = 1$인 경우에 의해 $r = \dim \operatorname{Ker} N = \dim \operatorname{Ker} N' = r'$이다. 자연수 $k$마다 (3)과 (4)의 왼쪽은 $\dim \operatorname{Ker} N^{k-1}$, $\dim \operatorname{Ker} N^k$, $\dim \operatorname{Ker} N^{k+1}$의 같은 식이고 $N'$에서도 같은 식이므로, 두 개수가 각각 같다. $V' = V$, $N' = N$이면 가정은 등식 $\dim \operatorname{Ker} N^k = \dim \operatorname{Ker} N^k$이다. $\blacksquare$
:::

## 예시와 반례

:::example[블록이 J₂(0), J₃(0), J₁(0) 인 조르당 행렬에서 읽은 핵의 차원]
$M$이 블록이 차례로 $J_2(0), J_3(0), J_1(0)$인 $6 \times 6$ 조르당 행렬([[jordan-block|조르당 블록과 조르당 행렬]])이고 $N = T_M : \mathbb{R}^6 \to \mathbb{R}^6$이라 합시다. [[matrix-in-bases|기저에 관한 행렬]]의 (7)과 [[matrix-of-a-linear-map|선형사상의 행렬]]에 의해 표준기저 $e_1, \dots, e_6$에서 $[N] = M$이므로, [[jordan-chain|조르당 사슬]]의 (6)의 (ii)에 의해 사슬 $e_1, e_2$와 $e_3, e_4, e_5$와 $e_6$의 모임이 $N$의 조르당 기저이고 $p = (2, 3, 1)$입니다.

(2)로 계수를 셉니다. $k = 1$이면 $q^{(1)} = (1, 2, 0)$이므로 $\operatorname{rank} N = 3$, $\dim \operatorname{Ker} N = 3$입니다. $k = 2$이면 $q^{(2)} = (0, 1, 0)$이므로 $\operatorname{rank} N^2 = 1$, $\dim \operatorname{Ker} N^2 = 5$입니다. $k \ge 3$이면 $q^{(k)} = (0, 0, 0)$이므로 $\dim \operatorname{Ker} N^k = 6$입니다. 직접 계산과도 맞습니다. [[jordan-block|조르당 블록과 조르당 행렬]]의 (2)의 (ii)에 의해 $M$의 열은 차례로 $0, e_1, 0, e_3, e_4, 0$이므로 [[kernel-and-range|핵과 상]]의 (2)에 의해 $\operatorname{Ran} N = \operatorname{span}(e_1, e_3, e_4)$이고, $N^2$은 $e_5$만 $e_3$으로 보내고 나머지 표준기저 벡터를 $0$으로 보냅니다.

(3)에 의해 길이가 $1, 2, 3, 4$ 이상인 사슬의 개수는 $3 - 0 = 3$, $5 - 3 = 2$, $6 - 5 = 1$, $6 - 6 = 0$이고, (4)에 의해 길이가 정확히 $1, 2, 3$인 사슬의 개수는 $2 \cdot 3 - 0 - 5 = 1$, $2 \cdot 5 - 3 - 6 = 1$, $2 \cdot 6 - 5 - 6 = 1$입니다. 실제로 길이 $2, 3, 1$인 사슬이 하나씩 있습니다.
:::

:::example[계수로 사슬의 길이를 읽는 5 × 5 멱영행렬]
$A$가 열이 차례로 $0, e_1, 0, e_1 + e_3, e_1$인 $5 \times 5$ 행렬이고 $N = T_A$라 합시다. $x = (x_1, \dots, x_5)$이면 $Nx = (x_2 + x_4 + x_5)e_1 + x_4 e_3$이고, $Ne_1 = Ne_3 = 0$이므로 $N(Nx) = 0$입니다. 그래서 $N^2 = o$이고 $N$은 멱영입니다. $\operatorname{Ran} N = \operatorname{span}(e_1, e_3)$이므로 $\operatorname{rank} N = 2$이고 [[rank-nullity-theorem|계수–퇴화차수 정리]]에 의해 $\dim \operatorname{Ker} N = 3$이며, $k \ge 2$이면 [[nilpotent-map|멱영사상]]의 (1)에 의해 $N^k = o$여서 $\dim \operatorname{Ker} N^k = 5$입니다.

(4)에 의해 $N$의 어느 조르당 기저에서든 길이가 $1$인 사슬은 $2 \cdot 3 - 0 - 5 = 1$개, 길이가 $2$인 사슬은 $2 \cdot 5 - 3 - 5 = 2$개, 길이가 $k \ge 3$인 사슬은 $2 \cdot 5 - 5 - 5 = 0$개입니다. 실제로 사슬 $e_1, e_2$와 $e_1 + e_3, e_4$와 $e_5 - e_2$를 보면 $Ne_2 = e_1$, $Ne_4 = e_1 + e_3$, $N(e_1 + e_3) = 0$, $N(e_5 - e_2) = e_1 - e_1 = 0$이고, 첫 벡터 $e_1, e_1 + e_3, e_5 - e_2$는 일차독립이므로 [[independence-of-jordan-chains|조르당 사슬의 일차독립]]의 (2)에 의해 이 모임은 조르당 기저입니다. (5)에 의해 다른 조르당 기저를 잡아도 길이 $2$인 사슬 둘과 길이 $1$인 사슬 하나입니다.
:::

:::counterexample[핵의 차원이 같고 사슬의 길이가 다른 두 멱영사상의 예]
$M_1$을 블록이 $J_4(0), J_1(0)$인 조르당 행렬, $M_2$를 블록이 $J_3(0), J_2(0)$인 조르당 행렬이라 하고, 첫째 예시처럼 표준기저로 $T_{M_1}$, $T_{M_2}$의 조르당 기저를 잡읍시다(길이 $(4, 1)$과 $(3, 2)$). (2)에 의해 $k = 1$이면 $q^{(1)}$은 각각 $(3, 0)$, $(2, 1)$이어서 두 사상의 계수는 모두 $3$이고 핵의 차원은 모두 $2$입니다. 그러나 $k = 2$이면 $q^{(2)}$가 $(2, 0)$, $(1, 0)$이어서 $\dim \operatorname{Ker} T_{M_1}^2 = 3$, $\dim \operatorname{Ker} T_{M_2}^2 = 4$입니다. 그래서 이 두 사상에서는 핵의 차원 하나로 사슬의 길이를 가를 수 없고, (4)는 세 지수 $k - 1$, $k$, $k + 1$의 핵의 차원을 씁니다. (4)로 길이가 $1$인 사슬의 개수를 세면 $2 \cdot 2 - 0 - 3 = 1$과 $2 \cdot 2 - 0 - 4 = 0$으로 다릅니다.
:::

## 확인 질문

:::check[7차원 공간 위의 멱영사상 N 에서 dim Ker N, dim Ker N², dim Ker N³, dim Ker N⁴ 가 차례로 3, 5, 6, 7 이면 조르당 기저의 사슬의 길이는 무엇인가?]
길이 $1, 2, 4$인 사슬이 하나씩입니다. $N$은 멱영이므로 [[jordan-basis-of-nilpotent-map|멱영사상의 조르당 기저]]의 (1)에 의해 조르당 기저가 있습니다. 먼저 $\operatorname{Ker} N^4$는 차원이 $7 = \dim V$인 부분공간이므로 [[dimension-of-subspace|부분공간의 차원]]의 (3)에 의해 $V$ 전체이고, $N^4 = o$입니다. [[power-of-linear-map|거듭제곱]]의 (2)의 (i)에 의해 $N^5 = N \circ N^4 = o$이므로 $\dim \operatorname{Ker} N^5 = 7$입니다. (4)로 세면 길이 $1$은 $2 \cdot 3 - 0 - 5 = 1$개, 길이 $2$는 $2 \cdot 5 - 3 - 6 = 1$개, 길이 $3$은 $2 \cdot 6 - 5 - 7 = 0$개, 길이 $4$는 $2 \cdot 7 - 6 - 7 = 1$개입니다. 길이의 합 $1 + 2 + 4 = 7$이 (2)의 (i)의 $\dim V$와 맞으므로 다른 길이의 사슬은 없습니다.
:::

:::check[k 가 커질 때 dim Ker N^k 가 늘어나는 폭이 커질 수 있는가?]
$N$에 조르당 기저가 있으면 커질 수 없습니다. (3)에 의해 늘어나는 폭 $\dim \operatorname{Ker} N^k - \dim \operatorname{Ker} N^{k-1}$은 길이가 $k$ 이상인 사슬의 개수이고, 길이가 $k + 1$ 이상인 사슬의 번호의 집합 $P_{\ge k+1}$은 $P_{\ge k}$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 (1)에 의해 개수가 더 크지 않습니다. 예를 들어 첫째 예시에서 폭은 $3, 2, 1, 0, 0, \dots$입니다.
:::
