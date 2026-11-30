---
title: 조르당 기저와 고유공간
title_en: Eigenspaces in a Jordan Basis
aliases: [조르당 기저에서의 핵, 사슬의 개수와 기하적 중복도, 첫 벡터로 된 고유공간의 기저, kernel of T − μ in a Jordan basis]
kind: theorem
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 체 위의 유한차원 벡터공간에서 선형사상 T 의 조르당 기저가 주어지면, 스칼라 μ 에 대하여 (T − μ i)v 의 좌표가 v 의 좌표로 사슬마다 계산되고, μ 에 대한 고유공간은 μ 에 속하는 사슬들의 첫 벡터를 기저로 갖는다. 따라서 그 차원은 μ 에 속하는 사슬의 개수이고, μ 가 고윳값인 것은 정확히 μ 에 속하는 사슬이 있을 때이다.
requires: [set, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, mathematical-induction, ring, ring-basic-properties, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, linear-maps-over-a-field, concatenating-bases, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, jordan-block-over-a-ring, jordan-chain-over-a-field, complex-field]
proof: full
sources:
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form, th:JordanForm 앞의 행렬 T₃, src/jc/jc4.tex:2245–2268; th:JordanForm 의 증명, src/jc/jc4.tex:2355–2363; III Nilpotence, III.2 Strings, th:NilMapHasStrBas 의 증명, src/jc/jc3.tex:1062–1068"
    checked: original
    note: "Hefferon 은 th:JordanForm 의 증명(jc4.tex:2355–2363)에서 각 string 의 맨 오른쪽의 0 이 아닌 벡터 w_{1,1}, …, w_{k,1} 이 저마다의 사상 t − λ 의 핵에 든다고 적고, 그래서('Thus') t − λ₁ 에 딸린 string 의 개수 q 가 W ∩ N(t − λ₁) 의 차원과 같다고 적는다. 첫 벡터들이 그 핵을 생성한다는 것은 그 자리에서 보이지 않는다. 이 항목의 (3)은 그 사실(t − λ₁ 을 W 로 제한한 사상에 쓰면 W ∩ N(t − λ₁) 이 핵이다)을 기저와 차원으로 진술하고, 좌표의 계산 (1), (2)로 증명한 것이다. 멱영사상에 대해서는 Hefferon 의 th:NilMapHasStrBas 의 증명(jc3.tex:1062–1068)이, R(t) 의 string 기저에서 각 string 의 마지막 벡터(t 가 0 으로 보내는 벡터)들이 R(t) ∩ N(t) 의 기저라고 적고 그 까닭을 'R(t) 의 원소가 0 으로 보내지는 것은 정확히 0 으로 가는 기저 벡터들의 일차결합일 때' 라는 한 문장으로 든다. 이것은 (3)을 R(t) 위로 제한한 t 와 μ = 0 에 쓴 것과 같은 내용이다. 예시 '블록이 J₂(i), J₁(i), J₁(2) 인 행렬의 고유공간'의 행렬은 jc4.tex:2245–2268 의 T₃ 처럼 한 고윳값에 크기 2 와 1 인 블록을 두고 다른 고윳값의 블록을 더한 꼴이다. Hefferon 은 T₃ 이 고윳값 3 에 딸린 블록 둘과 2, −1 에 딸린 블록 하나씩을 갖는다고 센다."
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, Theorem 4.1 의 증명, p.268; Theorem 4.2 의 증명, pp.268–269; 4.3 Dot diagrams. Uniqueness of the Jordan canonical form, pp.269–271"
    checked: original
    note: "출처 Theorem 4.1 의 증명(p.268)은 사슬의 첫 벡터들이 Ker A 에 들고 일차독립이므로 dim Ker A ≥ r 이라고 적고, Theorem 4.2 의 증명(p.269)은 첫 벡터들과 덧붙인 u_j 들이 Ker A 의 기저이므로 dim Ker A = r + q 라고 적는다. 출처 4.3(p.271)은 멱영 연산자의 dot diagram 에서 첫째 줄의 점의 개수가 dim Ker A 라고 적는다. 이것은 멱영 연산자의 조르당 기저에서 사슬의 개수가 핵의 차원이라는 것으로, 이 항목의 (3)을 모든 λ_k 가 0 이고 μ = 0 인 경우에 쓴 것과 같은 내용이다. 출처는 이것을 A 가 dot diagram 의 첫째 줄을 지운다는 그림으로 설명한다. 이 항목은 일반 선형사상과 아무 μ 에 대하여 좌표로 증명한다. 예시 '블록이 J₂(i), J₁(i), J₁(2) 인 행렬의 고유공간'과 확인 질문 '모든 사슬이 μ 에 속하면 고유공간의 차원은?'은 고유공간의 차원을 블록의 개수로 읽는다는 점에서 p.271 의 그 문장과 같은 발상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(반례의 결론 대조, 지휘자 결정의 수정은 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 유한차원 [[vector-space-over-a-field|벡터공간]]이며 $T \in L(V, V)$라 하자. 생성 $\operatorname{span}_F$와 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이고, 기저는 [[basis-over-a-field|체 위의 기저와 좌표]], $\dim_F$는 [[dimension-over-a-field|체 위의 차원]], $\operatorname{Ker}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]], $L(V, V)$와 $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]], $T - \mu i_V$와 고유공간과 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]], 좌표벡터 $[v]_c$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 자리 $s_k$, 첨수의 집합 $\Lambda$, 순증가 함수와 $|K|$는 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 것이고, 조르당 사슬의 모임, 이어 붙인 열, 조르당 기저는 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 것이다.

$(\lambda, p, b)$가 사슬 $r \ge 0$개로 된 $T$의 조르당 기저이고 $c$가 그 이어 붙인 열이라 하자. $\mu \in F$에 대하여
$$
K_\mu = \{k \in \{1, \dots, r\} : \lambda_k = \mu\}
$$
로 두고, $k \in K_\mu$인 $k$번째 사슬을 이 조르당 기저의 **$\mu$에 속하는 사슬**이라 한다. $|K_\mu|$를 $\mu$에 속하는 사슬의 **개수**라 한다($r = 0$이면 $K_\mu = \emptyset$이고 개수는 $0$이다). 다음이 성립한다.

1. (좌표) $r \ge 1$이라 하자. $v \in V$이고 $\alpha = [v]_c$, $\beta = [(T - \mu i_V)v]_c$라 하자. $(k, j) \in \Lambda$이고 $i = s_{k-1} + j$이면
   $$
   \begin{aligned}
   \beta_i &= (\lambda_k - \mu)\alpha_i + \alpha_{i+1} \\
   &\qquad (j < p_k), \\
   \beta_i &= (\lambda_k - \mu)\alpha_i \\
   &\qquad (j = p_k)
   \end{aligned}
   $$
   이다. 특히 $\lambda_k = \mu$이면 $\beta_{s_k} = 0$이다. 곧 $(T - \mu i_V)v$의 좌표는 $\mu$에 속하는 사슬의 끝 벡터의 자리에서 $0$이다.
2. (핵의 좌표) $r \ge 1$이라 하자. $v \in V$이고 $\alpha = [v]_c$이면, $(T - \mu i_V)v = 0_V$인 것은 정확히 모든 $(k, j) \in \Lambda$에서 "$\lambda_k \ne \mu$이거나 $j \ge 2$이면 $\alpha_{s_{k-1}+j} = 0$"일 때이다.
3. (고유공간의 기저) $q = |K_\mu|$이고 $\sigma : \{1, \dots, q\} \to \{1, \dots, r\}$가 치역이 $K_\mu$인 순증가 함수라 하자(이런 $\sigma$가 있다). 그러면 $t$번째 항이 $b_{\sigma(t),1}$인 길이 $q$인 열은 $\operatorname{Ker}(T - \mu i_V)$의 기저이다. 따라서
   $$
   \dim_F \operatorname{Ker}(T - \mu i_V) = |K_\mu|
   $$
   이다. 곧 $\mu$에 대한 고유공간의 차원은 $\mu$에 속하는 사슬의 개수이다.
4. (고윳값) $\mu$가 $T$의 고윳값인 것은 정확히 $\lambda_k = \mu$인 $k \in \{1, \dots, r\}$가 있을 때이다. 특히 모든 $\lambda_k$는 $T$의 고윳값이다.
:::

:::english
Let $F$ be a field, $V$ a finite-dimensional vector space over $F$, and $T \in L(V, V)$. The span $\operatorname{span}_F$ and subspaces are those of the entry on span and independence over a field; bases are those of the entry on bases and coordinates over a field, $\dim_F$ that of the entry on dimension over a field, $\operatorname{Ker}$ that of the entry on linear maps and kernels over a field, $L(V, V)$ and $i_V$ those of the entry on matrices and linear maps over a field, $T - \mu i_V$, eigenspaces and eigenvalues those of the entry on eigenvalues and diagonalization over a field, and coordinate vectors $[v]_c$ those of the entry on matrices in bases and similarity over a field. The positions $s_k$, the index set $\Lambda$, strictly increasing functions and $|K|$ are those of the entry on Jordan blocks and Jordan matrices over a ring, and collections of Jordan chains, concatenated sequences and Jordan bases are those of the entry on Jordan chains and Jordan bases over a field.

Let $(\lambda, p, b)$ be a Jordan basis of $T$ with $r \ge 0$ chains, and let $c$ be its concatenated sequence. For $\mu \in F$ put
$$
K_\mu = \{k \in \{1, \dots, r\} : \lambda_k = \mu\},
$$
and call the $k$th chain with $k \in K_\mu$ a **chain belonging to $\mu$** of this Jordan basis. $|K_\mu|$ is called the **number** of chains belonging to $\mu$ (if $r = 0$ then $K_\mu = \emptyset$ and the number is $0$). The following hold.

1. (Coordinates) Let $r \ge 1$. Let $v \in V$, $\alpha = [v]_c$ and $\beta = [(T - \mu i_V)v]_c$. If $(k, j) \in \Lambda$ and $i = s_{k-1} + j$, then
   $$
   \begin{aligned}
   \beta_i &= (\lambda_k - \mu)\alpha_i + \alpha_{i+1} \\
   &\qquad (j < p_k), \\
   \beta_i &= (\lambda_k - \mu)\alpha_i \\
   &\qquad (j = p_k).
   \end{aligned}
   $$
   In particular, if $\lambda_k = \mu$ then $\beta_{s_k} = 0$. That is, the coordinates of $(T - \mu i_V)v$ vanish at the positions of the end vectors of the chains belonging to $\mu$.
2. (Coordinates of the kernel) Let $r \ge 1$. If $v \in V$ and $\alpha = [v]_c$, then $(T - \mu i_V)v = 0_V$ exactly when, for every $(k, j) \in \Lambda$, "if $\lambda_k \ne \mu$ or $j \ge 2$, then $\alpha_{s_{k-1}+j} = 0$".
3. (A basis of the eigenspace) Let $q = |K_\mu|$ and let $\sigma : \{1, \dots, q\} \to \{1, \dots, r\}$ be a strictly increasing function whose image is $K_\mu$ (such a $\sigma$ exists). Then the sequence of length $q$ whose $t$th term is $b_{\sigma(t),1}$ is a basis of $\operatorname{Ker}(T - \mu i_V)$. Hence
   $$
   \dim_F \operatorname{Ker}(T - \mu i_V) = |K_\mu|.
   $$
   That is, the dimension of the eigenspace for $\mu$ is the number of chains belonging to $\mu$.
4. (Eigenvalues) $\mu$ is an eigenvalue of $T$ exactly when there is $k \in \{1, \dots, r\}$ with $\lambda_k = \mu$. In particular, every $\lambda_k$ is an eigenvalue of $T$.
:::

## 직관

조르당 기저의 좌표로 보면 $T - \mu i_V$는 사슬마다 따로 움직입니다. $k$번째 사슬에서는 $T - \mu i_V$가 $T - \lambda_k i_V$에 $(\lambda_k - \mu)i_V$를 더한 것이므로, 각 좌표에 $\lambda_k - \mu$를 곱하고 같은 사슬의 다음 좌표를 한 칸 앞으로 당겨 더합니다((1)). 사슬의 끝 자리에는 당겨 올 좌표가 없습니다.

그래서 $\lambda_k \ne \mu$인 사슬에서는 끝 자리부터 거꾸로 따라가면 좌표가 모두 $0$이어야 $(T - \mu i_V)v = 0_V$가 되고, $\lambda_k = \mu$인 사슬에서는 한 칸씩 당기는 것만 남으므로 첫 자리의 좌표만 자유롭습니다((2)). 고유공간은 $\mu$에 속하는 사슬마다 첫 벡터 하나씩으로 생성되고, 그 차원은 블록의 크기가 아니라 블록의 개수입니다((3)).

이 개수는 사슬의 길이와 상관이 없습니다. 사슬의 길이는 모두 $1$ 이상이므로 $\mu$에 속하는 사슬의 길이를 모두 더한 것은 이 개수 이상이고, 그 가운데 길이가 $2$ 이상인 사슬이 있으면 이 개수보다 큽니다.

## 증명

:::idea
조르당 기저에서의 행렬은 조르당 행렬이고, 그것에서 $\mu I_n$을 빼도 조르당 행렬이다. 그 행렬을 좌표에 곱한 값이 사슬마다 계산되므로, 핵의 조건을 사슬마다 끝 자리부터 풀어 읽는다.
:::

:::hint
$[T - \mu i_V]_c$를 $[T]_c$와 $I_n$으로 쓰고, 조르당 행렬과 벡터의 곱을 쓴다.
:::

:::hint
$\lambda_k \ne \mu$인 사슬에서는 $j = p_k$부터 $j = 1$까지 내려가는 귀납을 쓴다. 기저의 일차독립과 생성을 보일 때는 $\mu$에 속하지 않는 사슬의 항을 계수 $0$으로 채운 일차결합을 만든다.
:::

:::proof
$F$의 계산은 [[ring|환]]의 정의와 [[ring-basic-properties|환의 기본 성질]]의 번호로, 정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7)로 인용한다. 벡터의 계산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건과 그 (1), (4)로 인용한다.

먼저 $r \ge 1$인 경우의 준비를 한다. [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (5)의 (iii)에 의해 $V \ne \{0_V\}$이면 $r \ge 1$이고, 거꾸로 $r \ge 1$이면 이어 붙인 열 $c$는 길이 $s_r \ge 1$인 기저이므로 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $n = \dim_F V = s_r \ge 1$이다. 같은 항목의 (5)의 (i)에 의해 $[T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬 $M$이다.

**(1).** $L(V, V)$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (1)에 의해 $F$ 위의 벡터공간이므로, 체 위의 벡터공간의 (1)의 (iii)에 의해 $T - \mu i_V = T + (-\mu) i_V$이다. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (4)에 의해 $[T - \mu i_V]_c = [T]_c + (-\mu)[i_V]_c = M + (-\mu) I_n$이고, $M_{n \times n}(F)$도 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (i)에 의해 $F$ 위의 벡터공간이므로 같은 이유로 $M + (-\mu)I_n = M - \mu I_n$이다. [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (6)의 (i)에 의해 $M - \mu I_n$은 블록이 차례로 $J_{p_k}(\lambda_k - \mu)$인 조르당 행렬이다. 기저에 관한 행렬의 (3)에 의해 $\beta = (M - \mu I_n)\alpha$이고, 환 위의 조르당 블록과 조르당 행렬의 (3)의 (iii)을 이 조르당 행렬에 쓰면 진술의 식이 나온다. $\lambda_k = \mu$이고 $i = s_k = s_{k-1} + p_k$이면 둘째 경우이므로 $\beta_{s_k} = 0 \alpha_{s_k} = 0$이다(환의 기본 성질의 (1)).

**(2).** 기저에 관한 행렬의 (1)에 의해 $w \in V$의 좌표벡터가 $0$인 것은 정확히 $w = \sum_{i=1}^{n} 0\, c_i = 0_V$일 때이다(체 위의 벡터공간의 (4)의 (v)). 따라서 $(T - \mu i_V)v = 0_V$인 것은 정확히 (1)의 $\beta$의 모든 항이 $0$일 때이다. $k \in \{1, \dots, r\}$을 하나 정하고 $k$번째 사슬의 자리에서 이 조건을 본다. 아래에서 $a_j = \alpha_{s_{k-1}+j}$($1 \le j \le p_k$)로 쓰고, [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (1)의 (i)에 의해 $\{1, \dots, n\}$의 모든 자리가 정확히 한 사슬의 자리라는 것을 쓴다. $j < p_k$이면 $s_{k-1} + j + 1 = s_{k-1} + (j + 1)$이고 $(k, j + 1) \in \Lambda$이므로 $\alpha_{s_{k-1}+j+1} = a_{j+1}$이다. 따라서 (1)에 의해 이 사슬의 자리에서 $\beta$의 값은 $j < p_k$이면 $(\lambda_k - \mu)a_j + a_{j+1}$이고 $j = p_k$이면 $(\lambda_k - \mu)a_{p_k}$이다.

$\lambda_k \ne \mu$인 경우. $d = \lambda_k - \mu \ne 0$이다. 이 사슬의 자리에서 $\beta$가 모두 $0$이면, $0 \le u \le p_k - 1$인 정수 $u$에 대한 [[mathematical-induction|수학적 귀납법]](시작점 $0$)으로 $a_{p_k - u} = 0$을 보인다. $u = 0$이면 $d a_{p_k} = 0$이고 [[field|체]]의 (5)에 의해 $dx = 0$인 $x$는 $d^{-1}0 = 0$ 하나뿐이므로 $a_{p_k} = 0$이다. $u + 1 \le p_k - 1$이고 $a_{p_k - u} = 0$이면 $j = p_k - u - 1 < p_k$에서 $0 = d a_j + a_{j+1} = d a_j + 0$이므로 같은 이유로 $a_j = 0$이다. 따라서 이 사슬의 모든 $a_j$가 $0$이다. 거꾸로 모든 $a_j$가 $0$이면 위 식의 값은 모두 $d0 + 0 = 0$이다.

$\lambda_k = \mu$인 경우. 이 사슬의 자리에서 $\beta$의 값은 $j < p_k$이면 $0 a_j + a_{j+1} = a_{j+1}$이고 $j = p_k$이면 $0$이다. 따라서 이 자리에서 $\beta$가 모두 $0$인 것은 정확히 $1 \le j \le p_k - 1$인 모든 $j$에서 $a_{j+1} = 0$, 곧 $2 \le j \le p_k$인 모든 $j$에서 $a_j = 0$일 때이다.

모든 자리는 정확히 한 사슬의 자리이므로, 두 경우를 모든 $k$에 대해 모으면 진술의 조건이 된다.

**(3).** $E = \operatorname{Ker}(T - \mu i_V)$라 하자. [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 (2)에 의해 $E$는 $V$의 부분공간이다. 환 위의 조르당 블록과 조르당 행렬의 (1)의 (iv)를 $r' = r$, $K = K_\mu$에 쓰면 진술의 $\sigma$가 있고, 그런 $\sigma$마다 $q = |K_\mu|$이다. $t$번째 항이 $u_t = b_{\sigma(t),1}$인 열을 $u$라 하자.

$r = 0$이면 [[basis-over-a-field|체 위의 기저와 좌표]]의 (2)에 의해 $V = \{0_V\}$이고 $E = \{0_V\}$이다. $K_\mu \subseteq \{1, \dots, 0\} = \emptyset$이므로 $q = 0$이고 $u$는 빈 열이며, 같은 (2)를 벡터공간 $E$에 쓰면 빈 열은 $E$의 기저이다.

$r \ge 1$이라 하자.
- $u_t \in E$: $k = \sigma(t) \in K_\mu$이므로 $\lambda_k = \mu$이고, 체 위의 조르당 사슬과 조르당 기저의 (3)의 (iii)에 의해 $Tb_{k,1} = \mu b_{k,1}$이다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (i)에 의해 $(T - \mu i_V)u_t = \mu u_t - \mu u_t = 0_V$이다.
- 계수의 확장: 길이 $q$인 스칼라의 열 $\gamma$에 대하여, $k = \sigma(t) \in K_\mu$에서 값이 $\gamma_t$인 함수 $a : K_\mu \to F$($\sigma$는 공역을 $K_\mu$로 두면 전단사이므로 $t$가 하나로 정해진다 — 환 위의 조르당 블록과 조르당 행렬의 (1)의 (iv))와 모든 값이 $1$인 함수 $h$를 잡는다. 체 위의 조르당 사슬과 조르당 기저의 (3)의 (iv)에 의해, 자리 $s_{k-1} + 1$($k \in K_\mu$)에서 $a_k$이고 그 밖에서 $0$인 길이 $n$인 스칼라의 열 $\alpha$가 하나 있고 $\sum_{i=1}^{n} \alpha_i c_i = \sum_{t=1}^{q} \gamma_t b_{\sigma(t),1} = \sum_{t=1}^{q} \gamma_t u_t$이다. 이 등식을 아래에서 (가)라 부른다.
- 일차독립: $\sum_{t=1}^{q} \gamma_t u_t = 0_V$이면 (가)에 의해 $\sum_{i=1}^{n} \alpha_i c_i = 0_V$이고, $c$는 일차독립이므로 모든 $\alpha_i$가 $0$이다. 특히 $\gamma_t = \alpha_{s_{\sigma(t)-1}+1} = 0$이다.
- 생성: $v \in E$이고 $\alpha = [v]_c$라 하자. (2)에 의해 $\alpha$는 $j = 1$이고 $k \in K_\mu$인 자리 $s_{k-1} + 1$에서만 $0$이 아닐 수 있다. $\gamma_t = \alpha_{s_{\sigma(t)-1}+1}$로 두면 이 $\alpha$는 위의 확장과 같은 열이므로 (가)와 기저에 관한 행렬의 (1)에 의해 $v = \sum_{i=1}^{n} \alpha_i c_i = \sum_{t=1}^{q} \gamma_t u_t \in \operatorname{span}_F(u)$이다. 거꾸로 $u$의 항이 모두 부분공간 $E$에 드므로 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 (2)의 (ii)에 의해 $\operatorname{span}_F(u) \subseteq E$이다. 따라서 $\operatorname{span}_F(u) = E$이다.

생성과 일차독립의 (5)에 의해 $u$는 벡터공간 $E$에서도 일차독립이고 $E$를 생성하므로 $E$의 기저이다. 체 위의 차원의 (4)에 의해 $\dim_F E = q = |K_\mu|$이다.

**(4).** 고윳값과 대각화의 (1)의 (ii)에 의해 $\mu$가 고윳값인 것은 정확히 $E \ne \{0_V\}$일 때이다. 체 위의 차원의 (6)을 벡터공간 $E$에 쓰면 $E = \{0_V\}$인 것은 정확히 $\dim_F E = 0$일 때이고, (3)에 의해 이것은 $|K_\mu| = 0$, 곧 [[finite-set|유한집합]]의 (F2)에 의해 $K_\mu = \emptyset$일 때이다. 따라서 $\mu$가 고윳값인 것은 정확히 $K_\mu \ne \emptyset$일 때이다. $\mu = \lambda_k$로 두면 $k \in K_\mu$이므로 마지막 문장이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[블록이 J₂(i), J₁(i), J₁(2) 인 행렬의 고유공간]
복소수 자리에 쓴 실수는 [[complex-field]]의 (3)의 약속대로 읽습니다. $F = \mathbb{C}$이고 $M$이 블록이 차례로 $J_2(i)$, $J_1(i)$, $J_1(2)$인 조르당 행렬이라 합시다. $n = 4$이고
$$
M = \begin{pmatrix} i & 1 & 0 & 0 \\ 0 & i & 0 & 0 \\ 0 & 0 & i & 0 \\ 0 & 0 & 0 & 2 \end{pmatrix}
$$
입니다. 표준기저 $e_1, \dots, e_4$는 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (5)의 (ii)에 의해 $T_M$의 조르당 기저의 이어 붙인 열입니다([[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (8)에 의해 표준기저에서의 행렬은 $[T_M]$이고, [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 그것은 $M$입니다). 사슬은 $e_1, e_2$($i$에 속함), $e_3$($i$에 속함), $e_4$($2$에 속함)입니다.

- $\mu = i$이면 $K_i = \{1, 2\}$이고, (3)에 의해 고유공간 $\operatorname{Ker}(T_M - i\, i_{\mathbb{C}^4})$의 기저는 첫 벡터 $e_1, e_3$이며 차원은 $2$입니다. 실제로 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (6)의 (i)과 (3)의 (iii)에 의해 $(M - iI_4)x = (x_2,\ 0,\ 0,\ (2 - i)x_4)$이므로 $x_2 = x_4 = 0$인 것이 핵입니다.
- $\mu = 2$이면 $K_2 = \{3\}$이고 고유공간의 기저는 $e_4$입니다.
- $\mu = 0$이면 $K_0 = \emptyset$이므로 (4)에 의해 $0$은 고윳값이 아닙니다.

$i$에 속하는 두 사슬의 길이의 합은 $3$이지만 고유공간의 차원은 $2$입니다.
:::

:::counterexample[조르당 기저가 아닌 사슬의 모임의 예]
(3)은 이어 붙인 열이 기저라는 가정을 씁니다. $F = \mathbb{C}$, $V = \mathbb{C}^2$, $T = i\, i_{\mathbb{C}^2}$라 하고, 사슬 하나로 된 모임($r = 1$, $\lambda_1 = i$, $p_1 = 1$, $b_{1,1} = e_1$)을 생각합시다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (i)에 의해 모든 $v$에서 $(T - i\, i_{\mathbb{C}^2})v = iv - iv = 0$이므로, $e_1 \ne 0$은 길이 $1$인 $i$에 속하는 사슬입니다([[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (2)의 (ii)). 이 모임에서 $i$에 속하는 사슬의 개수는 $1$이지만, 고유공간 $\operatorname{Ker}(T - i\, i_{\mathbb{C}^2})$는 $\mathbb{C}^2$ 전체이고 [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 차원이 $2$입니다. 이 모임의 이어 붙인 열 $e_1$은 길이가 $1$이어서 같은 항목의 (5)의 (ii)에 의해 $\mathbb{C}^2$를 생성하지 않으므로, 이 모임은 조르당 기저가 아닙니다.
:::

## 확인 질문

:::check[모든 사슬이 μ 에 속하면 고유공간의 차원은?]
모든 $k$에서 $\lambda_k = \mu$이면 $K_\mu = \{1, \dots, r\}$이므로 (3)에 의해 $\dim_F \operatorname{Ker}(T - \mu i_V) = r$, 곧 사슬의 개수입니다. 예컨대 $\dim_F V = n \ge 1$이고 $T = \mu i_V$이면, $V$의 기저의 각 항을 길이 $1$인 사슬로 둔 모임이 조르당 기저이고($T - \mu i_V$는 모든 벡터를 $0_V$로 보내므로 [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (2)의 (ii)에 의해 $0_V$가 아닌 벡터 하나는 사슬입니다) $r = n$이며, 고유공간은 $V$ 전체로 차원이 $n$입니다.
:::

:::check[J₃(λ) 의 대각성분 λ 가 아닌 μ 에 대하여 고유공간은 무엇인가?]
$F$ 위의 $J_3(\lambda)$에서, [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (8)과 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (4)에 의해 표준기저에서의 $T_{J_3(\lambda)}$의 행렬은 $[T_{J_3(\lambda)}] = J_3(\lambda)$이므로, [[jordan-chain-over-a-field|체 위의 조르당 사슬과 조르당 기저]]의 (5)의 (ii)에 의해 표준기저는 사슬 하나($r = 1$, $\lambda_1 = \lambda$)로 된 조르당 기저의 이어 붙인 열입니다. $\mu \ne \lambda$이면 $K_\mu = \emptyset$이므로 (3)에 의해 고유공간의 차원은 $0$, 곧 고유공간은 $\{0\}$이고, (4)에 의해 $\mu$는 고윳값이 아닙니다. (2)로 보면 $\lambda_1 \ne \mu$이므로 세 좌표가 모두 $0$이어야 합니다.
:::
