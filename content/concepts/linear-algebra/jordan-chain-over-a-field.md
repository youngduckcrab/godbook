---
title: 체 위의 조르당 사슬과 조르당 기저
title_en: Jordan Chains and Jordan Bases over a Field
aliases: [복소 조르당 사슬, 체 위의 조르당 사슬, 체 위의 조르당 기저, 사슬의 모임, Jordan chain over a field, Jordan basis over a field]
kind: definition
field: linear-algebra
msc: ["15A21"]
level: undergrad
summary: 체 F 위의 벡터공간 V 와 선형사상 N 에 대하여 첫 벡터가 영벡터가 아니고 N 이 첫 벡터를 영벡터로, 각 벡터를 바로 앞의 벡터로 보내는 유한 열을 N 의 조르당 사슬이라 하고, T − λ i 의 사슬을 λ 에 속하는 T 의 사슬이라 한다. 사슬 여럿의 모임과 그 이어 붙인 열, 이어 붙인 열이 기저인 조르당 기저를 정의하고, 사슬을 늘리기, 모임의 사슬마다 벡터를 덧붙이기, 두 모임을 합치기, 조르당 기저에서의 행렬이 조르당 행렬이라는 것, 불변 부분공간으로 제한한 사상의 사슬을 정리한다.
requires: [set, function, real-number-arithmetic, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, recursion-theorem, ring, ring-basic-properties, field, finite-sums-in-a-ring, vector-space-over-a-field, span-and-independence-over-a-field, basis-over-a-field, dimension-over-a-field, basis-extension-over-a-field, linear-maps-over-a-field, concatenating-bases, matrix-over-a-ring, matrix-product-over-a-ring, matrices-and-linear-maps-over-a-field, matrix-in-bases-over-a-field, eigenvalue-over-a-field, invariant-subspace-over-a-field, jordan-block-over-a-ring, vector-space, jordan-chain, complex-field]
sources:
  - ref: treil-linear-algebra-done-wrong
    loc: "9장 4절 Structure of nilpotent operators, (4.2)–(4.3), pp.266–267; 4.1 Cycles of generalized eigenvectors 의 Definition 과 Remark, p.267; 4.2 Jordan canonical form of a nilpotent operator 의 Theorem 4.2 와 그 증명, pp.268–269, Definition(Jordan canonical basis)과 Corollary 4.3, p.269; 9장 5절 Jordan decomposition theorem, Theorem 5.1 과 그 뒤의 문단, p.272"
    checked: original
    note: "출처 4.1 의 Definition(p.267)은 멱영 연산자 A 에 대하여 (4.2) Av₁ = 0, (4.3) Av_{k+1} = v_k 를 만족하는 영이 아닌 벡터의 사슬 v₁, …, v_p 를 cycle of generalized eigenvectors 라 하고 v₁ 을 initial vector, v_p 를 end vector, p 를 length 라 한다. 이 항목은 이것을 '조르당 사슬'로 옮기고, N 이 멱영이라는 가정 없이 정의하며, 영이 아님을 첫 벡터에만 요구한다. 출처의 Remark(p.267)는 일반 연산자에 대해 (A − λI)v₁ = 0, (A − λI)v_{k+1} = v_k 인 사슬을 같은 이름으로 정의할 수 있다고 적는다. 이 항목의 'λ 에 속하는 T 의 조르당 사슬'이 그것이고 λ 는 체 F 의 원소이다. 출처 Theorem 4.2 의 증명(pp.268–269)은 사슬 C_k 의 끝 벡터가 Ran A 에 들므로 A v^k_{p_k+1} = v^k_{p_k} 인 벡터를 찾아 사슬을 늘리고('extend each cycle C_k to a bigger cycle'), Ker A 의 벡터 u_j 를 길이 1 인 사슬로 본다('can be treated as a cycle of length 1'). 이 항목의 (2)의 (i), (ii)와 (4)의 (i), (ii)는 그 두 조작을 사슬의 모임에 대한 진술로 둔 것이다. 출처는 사슬 여럿을 'union' 으로 다루고, 이 항목은 사슬의 모임을 첨수 집합 Λ 위의 함수로 정의하고 이어 붙인 열을 쓴다. 출처 4.2 의 Definition(p.269)은 멱영 연산자의 사슬들의 합집합으로 된 기저를 Jordan canonical basis 라 하고, Theorem 5.1 뒤의 문단(p.272)은 일반 연산자의 행렬이 블록 대각 꼴 (5.1)이 되는 기저를 같은 이름으로 부른다. 이 항목의 조르당 기저는 일반 연산자의 사슬(사슬마다 λ 가 다를 수 있다)의 모임으로 정의한다. 출처 Corollary 4.3(p.269)의 증명은 길이 p 인 사슬이 (4.1) 꼴의 p × p 블록을 준다고 적는다. (5)의 (i)이 그 사실이다."
  - ref: hefferon-linear-algebra
    loc: "5장 Similarity, IV Jordan Form, IV.2 Jordan Canonical Form 의 ex:SingJordBlock, src/jc/jc4.tex:1860–2005; src/jc/jc4.tex:2131–2133; th:JordanForm 앞의 행렬 T₁, src/jc/jc4.tex:2182–2205; th:JordanForm 의 증명, src/jc/jc4.tex:2321–2334, 2338–2351, 2365–2401; III Nilpotence, III.2 Strings, t-string 의 Definition, src/jc/jc3.tex:796–805; th:NilMapHasStrBas 의 증명, src/jc/jc3.tex:1071–1113"
    checked: original
    note: "Hefferon 은 jc4.tex:2131–2133 에서 Jordan form 에 딸린 기저의 string 을 Jordan string 또는 Jordan chain 이라 부른다. th:JordanForm 의 증명(jc4.tex:2321–2334)은 W = Ran(t − λ₁) 이 t − λ₁ 으로 자기 자신에 보내진다는 것으로 제한한 사상을 W 위의 사상으로 보고, 귀납 가정의 string 기저를 W 에서 얻는다. 이 항목의 (6)은 불변 부분공간으로 제한한 사상의 사슬이 원래 사상의 사슬이라는 것이다. 같은 증명(jc4.tex:2365–2401)은 λ₁ 에 속하는 string 마다 끝에 원상 x_i 를 붙이고('Prefix each string with one such vector') Ker(t − λ₁) 의 벡터 y_j 를 string 의 목록에 넣는다('incorporate them into the list of strings'). 이 항목의 (4)의 (i), (ii)는 그 두 조작이다. 멱영사상에 대한 th:NilMapHasStrBas 의 증명(jc3.tex:1071–1113)도 핵의 벡터 ξ 들을 덧붙이고 각 string 에 원상 v_i 를 붙인다. th:JordanForm 의 증명의 그림(jc4.tex:2338–2351)은 t − λ₁ 이 보내는 방향으로 w_{i,n_i} → ⋯ → w_{i,1} → 0 으로 늘어놓으므로 w_{i,1} 이 이 항목의 첫 벡터이다. 예시 'i 에 속하는 길이 2 인 사슬'은 ex:SingJordBlock(jc4.tex:1860–2005)이 고윳값이 하나뿐인 2 × 2 행렬 T 에서 T − 3I 의 string 기저를 찾는 것과 같은 발상이다(그 T − 3I 도 삼각행렬이 아닌 영이 아닌 멱영행렬이다). 반례 'Hefferon 의 string 의 순서로 늘어놓은 열의 예'의 열은 Hefferon 의 t-string 의 Definition(jc3.tex:796–805)의 순서 v, t(v), …, t^{k−1}(v) 와 같은 순서로 늘어놓은 것이다. 확인 질문 '모든 사슬의 길이가 1 인 조르당 기저는 어떤 기저이고 그 기저에서의 행렬은 무엇인가?'는 jc4.tex:2182–2205 가 대각화 가능한 경우의 기저를 고유벡터 β_i 가 저마다 t − λ_i 로 0 에 가는 길이 1 인 string 들로 그리고 그 행렬을 대각행렬 T₁ 로 드는 것과 같은 발상이다."
status: reviewed
review_note: "2026-11-30 자기 검토와 지휘자 확인(반례의 결론 대조, 지휘자 결정의 수정은 word-diff). 독립 검토 없음"
added: 2026-11-30
---

:::statement
$F$가 [[field|체]]이고 $V$가 $F$ 위의 [[vector-space-over-a-field|벡터공간]]이라 하자. 영벡터 $0_V$, 스칼라배, 벡터의 열과 스칼라의 열, 합의 기호 $\sum$은 [[vector-space-over-a-field|체 위의 벡터공간]]의 것이고, 생성 $\operatorname{span}_F$, 일차독립, 덧붙인 열, 부분공간은 [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 것이며, 기저와 좌표는 [[basis-over-a-field|체 위의 기저와 좌표]], 유한차원과 $\dim_F$는 [[dimension-over-a-field|체 위의 차원]]의 것이다. $\operatorname{Ker}$은 [[linear-maps-over-a-field|체 위의 선형사상과 핵]]의 것이고, $L(V, V)$와 그 연산, 영사상 $o$, $i_V$는 [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 것이다. $\lambda \in F$에 대한 $T - \lambda i_V$, 고유벡터와 고윳값은 [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 것이고, $T$-불변 부분공간과 제한한 사상 $T|_E$는 [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 것이며, 좌표벡터 $[v]_{\mathcal{B}}$와 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 것이다. 집합의 원소의 열과 이어 붙인 열, 자리 $s_k$, 첨수의 집합 $\Lambda$, 차례로 이어 붙인 열, 조르당 블록 $J_p(\lambda)$와 조르당 행렬은 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 것이다($R = F$).

**조르당 사슬.** $N \in L(V, V)$이고 $p$가 자연수라 하자. 길이 $p$인 $V$의 열 $b_1, \dots, b_p$가 $N$의 **조르당 사슬**(Jordan chain)인 것은 정확히 다음 셋이 모두 성립할 때이다.
- $b_1 \ne 0_V$이다.
- $Nb_1 = 0_V$이다.
- $1 \le j \le p - 1$인 모든 정수 $j$에서 $Nb_{j+1} = b_j$이다.

이때 $b_1$을 이 사슬의 **첫 벡터**(initial vector), $b_p$를 **끝 벡터**(end vector), $p$를 **길이**(length)라 한다. 줄여서 "$N$의 사슬"이라고도 한다. $T \in L(V, V)$이고 $\lambda \in F$일 때, $T - \lambda i_V$의 조르당 사슬을 **$\lambda$에 속하는 $T$의 조르당 사슬**이라 한다.

**사슬의 모임.** $T \in L(V, V)$이고 $r \ge 0$이 정수라 하자.
- $r \ge 1$이라 하자. $T$의 조르당 사슬 $r$개의 **모임**(collection)이란 $F$의 원소의 열 $\lambda_1, \dots, \lambda_r$(같은 원소가 여러 번 나와도 된다), 자연수의 열 $p_1, \dots, p_r$, 그리고 이 $p$로 정한 $\Lambda$에 대한 함수 $b : \Lambda \to V$의 세 쌍 $(\lambda, p, b)$로서, 모든 $k \in \{1, \dots, r\}$에서 $j \in \{1, \dots, p_k\}$를 $b_{k,j}$로 보내는 길이 $p_k$인 열 $\mathcal{B}_k$가 $\lambda_k$에 속하는 $T$의 조르당 사슬인 것이다. $\mathcal{B}_k$를 모임의 **$k$번째 사슬**이라 한다. $\mathcal{B}_1, \dots, \mathcal{B}_r$을 차례로 이어 붙인 길이 $s_r = p_1 + \cdots + p_r$인 $V$의 열 $c$를 모임의 **이어 붙인 열**이라 하고, $k$번째 항이 $b_{k,1}$인 길이 $r$인 열을 모임의 **첫 벡터의 열**이라 한다.
- $r = 0$이면 사슬이 없는 **빈 모임**(empty collection) 하나만 생각하고, 그 이어 붙인 열과 첫 벡터의 열은 모두 빈 열로, $s_0 = 0$으로 둔다.

**조르당 기저.** $V$가 유한차원이고 $T \in L(V, V)$라 하자. $T$의 조르당 사슬의 모임(빈 모임을 포함한다)이 $T$의 **조르당 기저**(Jordan basis)인 것은 정확히 그 이어 붙인 열이 $V$의 기저일 때이다.

다음이 성립한다. $T \in L(V, V)$이다.

1. ($\lambda$에 속하는 사슬) $\lambda \in F$이고 $p$가 자연수라 하자.
   - (i) 길이 $p$인 열 $b_1, \dots, b_p$가 $\lambda$에 속하는 $T$의 조르당 사슬인 것은 정확히 $b_1 \ne 0_V$, $Tb_1 = \lambda b_1$이고 $1 \le j \le p - 1$에서 $Tb_{j+1} = b_j + \lambda b_{j+1}$일 때이다. 이때 $b_1$은 $\lambda$에 속하는 $T$의 고유벡터이고, $\lambda$는 $T$의 고윳값이다.
   - (ii) $T - 0\, i_V = T$이다. 따라서 $0$에 속하는 $T$의 조르당 사슬은 $T$의 조르당 사슬과 같다.
2. (사슬 늘리기) $N \in L(V, V)$이고 $b_1, \dots, b_p$가 $N$의 조르당 사슬이라 하자.
   - (i) $x \in V$이고 $Nx = b_p$이면 덧붙인 열 $b_1, \dots, b_p, x$는 첫 벡터가 $b_1$이고 끝 벡터가 $x$인 길이 $p + 1$인 $N$의 조르당 사슬이다.
   - (ii) 길이 $1$인 열 $v$가 $N$의 조르당 사슬인 것은 정확히 $v \ne 0_V$이고 $Nv = 0_V$일 때이다.
3. (이어 붙인 열) $r \ge 1$이고 $(\lambda, p, b)$가 $T$의 조르당 사슬 $r$개의 모임, $c$가 그 이어 붙인 열이며 $n = s_r$이라 하자.
   - (i) $\{1, \dots, n\}$의 모든 $i$에 대하여 $i = s_{k-1} + j$인 $(k, j) \in \Lambda$가 정확히 하나 있고, 그때 $c_i = b_{k,j}$이다.
   - (ii) (일차결합) 길이 $n$인 스칼라의 열 $\alpha_1, \dots, \alpha_n$에 대하여, $k \in \{1, \dots, r\}$마다 $w_k = \sum_{j=1}^{p_k} \alpha_{s_{k-1}+j}\, b_{k,j}$라 하면 $\sum_{i=1}^{n} \alpha_i c_i = \sum_{k=1}^{r} w_k$이고, $w_k \in \operatorname{span}_F(\mathcal{B}_k)$이다.
   - (iii) ($T$의 값) $(k, j) \in \Lambda$이고 $i = s_{k-1} + j$라 하자. $j = 1$이면 $Tc_i = \lambda_k c_i$이고, $j \ge 2$이면 $Tc_i = c_{i-1} + \lambda_k c_i$이다.
   - (iv) (일부 자리만 $0$이 아닌 계수) $K \subseteq \{1, \dots, r\}$이고 $\sigma : \{1, \dots, q\} \to \{1, \dots, r\}$가 치역이 $K$인 순증가 함수이며, $a : K \to F$와 $h : K \to \mathbb{Z}$가 모든 $k \in K$에서 $1 \le h_k \le p_k$인 함수라 하자. $k \in K$에서 $\alpha_{s_{k-1}+h_k} = a_k$이고 그 밖의 모든 자리에서 $0$인 길이 $n$인 스칼라의 열 $\alpha$가 정확히 하나 있고
     $$
     \sum_{i=1}^{n} \alpha_i c_i = \sum_{t=1}^{q} a_{\sigma(t)}\, b_{\sigma(t),h_{\sigma(t)}}
     $$
     이다. 따라서 $c$가 $V$의 기저이면 오른쪽 벡터의 $c$에 관한 좌표는 $\alpha$이다. 특히 모든 $h_k = p_k$이면 $\sum_{t=1}^{q} a_{\sigma(t)}\, b_{\sigma(t),p_{\sigma(t)}}$의 좌표는 끝 자리 $s_k$($k \in K$)에서 $a_k$이고 다른 자리에서 $0$이다.
4. (모임 고치기)
   - (i) (사슬마다 벡터를 덧붙이기) $r \ge 1$이고 $(\lambda, p, b)$가 $T$의 조르당 사슬 $r$개의 모임이라 하자. $K \subseteq \{1, \dots, r\}$이고 $x : K \to V$가 모든 $k \in K$에서 $(T - \lambda_k i_V)\, x_k = b_{k,p_k}$인 함수라 하자. $k \in K$이면 $p'_k = p_k + 1$, $k \notin K$이면 $p'_k = p_k$로 두고, 이 $p'$으로 정한 자리와 첨수의 집합을 $s'_k$, $\Lambda'$이라 하자. 그러면 $(k, j) \in \Lambda'$에서 $j \le p_k$이면 $b'_{k,j} = b_{k,j}$이고 $j = p_k + 1$이면 $b'_{k,j} = x_k$인 함수 $b' : \Lambda' \to V$가 정확히 하나 있다. $(\lambda, p', b')$는 $T$의 조르당 사슬 $r$개의 모임이고, 그 $k$번째 사슬은 $k \notin K$이면 $\mathcal{B}_k$, $k \in K$이면 덧붙인 열 $\mathcal{B}_k, x_k$이다. 또 $s'_r = s_r + |K|$이다.
   - (ii) (두 모임 합치기) $r, r' \ge 0$이고 $(\lambda, p, b)$가 $T$의 조르당 사슬 $r$개의 모임, $(\lambda', p', b')$가 $T$의 조르당 사슬 $r'$개의 모임이며, 이어 붙인 열이 각각 $c$, $c'$이라 하자. $r \ge 1$이고 $r' \ge 1$이면, $\lambda''$와 $p''$를 각각 $\lambda$와 $\lambda'$, $p$와 $p'$을 이어 붙인 길이 $r + r'$인 열이라 하고, 그 $p''$로 정한 자리와 첨수의 집합을 $s''_k$, $\Lambda''$라 하자. 그러면 $k \le r$이면 $b''_{k,j} = b_{k,j}$이고 $1 \le k \le r'$이면 $b''_{r+k,j} = b'_{k,j}$인 함수 $b'' : \Lambda'' \to V$가 정확히 하나 있다. $(\lambda'', p'', b'')$는 $T$의 조르당 사슬 $r + r'$개의 모임이고, 그 $k$번째 사슬은 $k \le r$이면 $(\lambda, p, b)$의 $k$번째 사슬, $k = r + k'$이면 $(\lambda', p', b')$의 $k'$번째 사슬이며, $s''_{r+r'} = s_r + s'_{r'}$이고, 그 이어 붙인 열은 $c$와 $c'$을 이어 붙인 열이다. $r = 0$이면 $(\lambda', p', b')$를, $r' = 0$이면 $(\lambda, p, b)$를(둘 다 $0$이면 빈 모임을) 두 모임을 **합친 모임**으로 둔다. 이때도 합친 모임은 $T$의 조르당 사슬 $r + r'$개의 모임이고, 그 이어 붙인 열은 $c$와 $c'$을 이어 붙인 열이며, 그 길이는 $s_r + s'_{r'}$이다. $r \ge 1$이고 $r' \ge 1$일 때의 $(\lambda'', p'', b'')$도 두 모임을 합친 모임이라 한다.
5. (조르당 기저에서의 행렬) $V$가 유한차원이라 하자.
   - (i) $\dim_F V = n \ge 1$이고, $r \ge 1$인 $T$의 조르당 사슬 $r$개의 모임 $(\lambda, p, b)$의 이어 붙인 열 $c$가 $V$의 기저이면, $s_r = n$이고 $[T]_c$는 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이다.
   - (ii) 거꾸로, $\dim_F V = n \ge 1$이고, $r$이 자연수, $\lambda_1, \dots, \lambda_r$이 $F$의 원소의 열, $p_1, \dots, p_r$이 $p_1 + \cdots + p_r = n$인 자연수의 열이며, $\mathcal{C} = C_1, \dots, C_n$이 $V$의 기저이고 $[T]_{\mathcal{C}}$가 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬이라 하자. 그러면 $(k, j) \in \Lambda$에서 $b_{k,j} = C_{s_{k-1}+j}$인 함수 $b$에 대하여 $(\lambda, p, b)$는 이어 붙인 열이 $\mathcal{C}$인 $T$의 조르당 사슬의 모임이고, 따라서 $T$의 조르당 기저이다.
   - (iii) 빈 모임이 $T$의 조르당 기저인 것은 정확히 $V = \{0_V\}$일 때이다. 따라서 $\dim_F V \ge 1$이면 $T$의 조르당 기저의 사슬의 개수 $r$은 $1$ 이상이고, $V = \{0_V\}$이면 빈 모임이 $T$의 조르당 기저이다.
6. (불변 부분공간 위의 사슬) $E$가 $T$-불변 부분공간이고 $\lambda \in F$라 하자. 모든 항이 $E$에 드는 $V$의 열이 $\lambda$에 속하는 $T|_E$의 조르당 사슬인 것은 정확히 그 열이 $\lambda$에 속하는 $T$의 조르당 사슬일 때이다. 따라서 $T|_E$의 조르당 사슬의 모임은 $T$의 조르당 사슬의 모임이기도 하고, 이어 붙인 열과 첫 벡터의 열은 어느 쪽으로 보아도 같다.
7. (실수의 경우) $F = \mathbb{R}$이고 $V$가 [[vector-space|벡터공간]]이면, 조르당 사슬, 첫 벡터, 끝 벡터, 길이, $\lambda$에 속하는 $T$의 조르당 사슬, 사슬의 모임과 그 이어 붙인 열과 첫 벡터의 열, 조르당 기저는 [[jordan-chain|조르당 사슬]]의 것과 같다.
:::

:::english
Let $F$ be a field and $V$ a vector space over $F$. The zero vector $0_V$, scalar multiplication, sequences of vectors and of scalars, and the summation sign $\sum$ are those of the entry on vector spaces over a field; the span $\operatorname{span}_F$, linear independence, appended sequences and subspaces are those of the entry on span and independence over a field; bases and coordinates are those of the entry on bases and coordinates over a field, and finite-dimensionality and $\dim_F$ those of the entry on dimension over a field. $\operatorname{Ker}$ is that of the entry on linear maps and kernels over a field, and $L(V, V)$ with its operations, the zero map $o$ and $i_V$ are those of the entry on matrices and linear maps over a field. For $\lambda \in F$, $T - \lambda i_V$, eigenvectors and eigenvalues are those of the entry on eigenvalues and diagonalization over a field; $T$-invariant subspaces and restricted maps $T|_E$ are those of the entry on invariant subspaces and restrictions over a field, and coordinate vectors $[v]_{\mathcal{B}}$ and matrices $[T]_{\mathcal{B}}$ are those of the entry on matrices in bases and similarity over a field. Sequences of elements of a set and their concatenations, the positions $s_k$, the index set $\Lambda$, concatenation in order, Jordan blocks $J_p(\lambda)$ and Jordan matrices are those of the entry on Jordan blocks and Jordan matrices over a ring (with $R = F$).

**Jordan chains.** Let $N \in L(V, V)$ and let $p$ be a natural number. A sequence $b_1, \dots, b_p$ in $V$ of length $p$ is a **Jordan chain** of $N$ exactly when all three of the following hold.
- $b_1 \ne 0_V$.
- $Nb_1 = 0_V$.
- $Nb_{j+1} = b_j$ for every integer $j$ with $1 \le j \le p - 1$.

Then $b_1$ is called the **initial vector** of the chain, $b_p$ its **end vector**, and $p$ its **length**. We also say "chain of $N$" for short. For $T \in L(V, V)$ and $\lambda \in F$, a Jordan chain of $T - \lambda i_V$ is called a **Jordan chain of $T$ belonging to $\lambda$**.

**Collections of chains.** Let $T \in L(V, V)$ and let $r \ge 0$ be an integer.
- Let $r \ge 1$. A **collection** of $r$ Jordan chains of $T$ is a triple $(\lambda, p, b)$ of a sequence $\lambda_1, \dots, \lambda_r$ of elements of $F$ (repetitions allowed), a sequence of natural numbers $p_1, \dots, p_r$, and a function $b : \Lambda \to V$ for the $\Lambda$ defined by this $p$, such that for every $k \in \{1, \dots, r\}$ the sequence $\mathcal{B}_k$ of length $p_k$ sending $j \in \{1, \dots, p_k\}$ to $b_{k,j}$ is a Jordan chain of $T$ belonging to $\lambda_k$. $\mathcal{B}_k$ is called the **$k$th chain** of the collection. The sequence $c$ in $V$ of length $s_r = p_1 + \cdots + p_r$ obtained by concatenating $\mathcal{B}_1, \dots, \mathcal{B}_r$ in order is called the **concatenated sequence** of the collection, and the sequence of length $r$ whose $k$th term is $b_{k,1}$ is called its **sequence of initial vectors**.
- If $r = 0$, we consider only the **empty collection**, with no chains; its concatenated sequence and its sequence of initial vectors are both the empty sequence, and we put $s_0 = 0$.

**Jordan bases.** Let $V$ be finite-dimensional and $T \in L(V, V)$. A collection of Jordan chains of $T$ (the empty collection included) is a **Jordan basis** of $T$ exactly when its concatenated sequence is a basis of $V$.

The following hold, where $T \in L(V, V)$.

1. (Chains belonging to $\lambda$) Let $\lambda \in F$ and let $p$ be a natural number.
   - (i) A sequence $b_1, \dots, b_p$ of length $p$ is a Jordan chain of $T$ belonging to $\lambda$ exactly when $b_1 \ne 0_V$, $Tb_1 = \lambda b_1$, and $Tb_{j+1} = b_j + \lambda b_{j+1}$ for $1 \le j \le p - 1$. Then $b_1$ is an eigenvector of $T$ belonging to $\lambda$, and $\lambda$ is an eigenvalue of $T$.
   - (ii) $T - 0\, i_V = T$. Hence the Jordan chains of $T$ belonging to $0$ are the same as the Jordan chains of $T$.
2. (Extending a chain) Let $N \in L(V, V)$ and let $b_1, \dots, b_p$ be a Jordan chain of $N$.
   - (i) If $x \in V$ and $Nx = b_p$, then the appended sequence $b_1, \dots, b_p, x$ is a Jordan chain of $N$ of length $p + 1$ with initial vector $b_1$ and end vector $x$.
   - (ii) A sequence $v$ of length $1$ is a Jordan chain of $N$ exactly when $v \ne 0_V$ and $Nv = 0_V$.
3. (The concatenated sequence) Let $r \ge 1$, let $(\lambda, p, b)$ be a collection of $r$ Jordan chains of $T$ with concatenated sequence $c$, and let $n = s_r$.
   - (i) For every $i$ in $\{1, \dots, n\}$ there is exactly one $(k, j) \in \Lambda$ with $i = s_{k-1} + j$, and then $c_i = b_{k,j}$.
   - (ii) (Linear combinations) For a sequence of scalars $\alpha_1, \dots, \alpha_n$ of length $n$, if $w_k = \sum_{j=1}^{p_k} \alpha_{s_{k-1}+j}\, b_{k,j}$ for each $k \in \{1, \dots, r\}$, then $\sum_{i=1}^{n} \alpha_i c_i = \sum_{k=1}^{r} w_k$, and $w_k \in \operatorname{span}_F(\mathcal{B}_k)$.
   - (iii) (Values of $T$) Let $(k, j) \in \Lambda$ and $i = s_{k-1} + j$. If $j = 1$ then $Tc_i = \lambda_k c_i$, and if $j \ge 2$ then $Tc_i = c_{i-1} + \lambda_k c_i$.
   - (iv) (Coefficients vanishing outside some positions) Let $K \subseteq \{1, \dots, r\}$, let $\sigma : \{1, \dots, q\} \to \{1, \dots, r\}$ be a strictly increasing function whose image is $K$, and let $a : K \to F$ and $h : K \to \mathbb{Z}$ be functions with $1 \le h_k \le p_k$ for every $k \in K$. There is exactly one sequence of scalars $\alpha$ of length $n$ with $\alpha_{s_{k-1}+h_k} = a_k$ for $k \in K$ and $0$ at every other position, and
     $$
     \sum_{i=1}^{n} \alpha_i c_i = \sum_{t=1}^{q} a_{\sigma(t)}\, b_{\sigma(t),h_{\sigma(t)}}.
     $$
     Hence if $c$ is a basis of $V$, the coordinates of the vector on the right with respect to $c$ are $\alpha$. In particular, if $h_k = p_k$ for all $k$, the coordinates of $\sum_{t=1}^{q} a_{\sigma(t)}\, b_{\sigma(t),p_{\sigma(t)}}$ are $a_k$ at the end positions $s_k$ ($k \in K$) and $0$ at the other positions.
4. (Modifying collections)
   - (i) (Appending a vector to some chains) Let $r \ge 1$ and let $(\lambda, p, b)$ be a collection of $r$ Jordan chains of $T$. Let $K \subseteq \{1, \dots, r\}$ and let $x : K \to V$ be a function with $(T - \lambda_k i_V)\, x_k = b_{k,p_k}$ for every $k \in K$. Put $p'_k = p_k + 1$ if $k \in K$ and $p'_k = p_k$ if $k \notin K$, and let $s'_k$ and $\Lambda'$ be the positions and the index set defined by this $p'$. Then there is exactly one function $b' : \Lambda' \to V$ with $b'_{k,j} = b_{k,j}$ for $(k, j) \in \Lambda'$ with $j \le p_k$ and $b'_{k,j} = x_k$ for $j = p_k + 1$. $(\lambda, p', b')$ is a collection of $r$ Jordan chains of $T$ whose $k$th chain is $\mathcal{B}_k$ if $k \notin K$ and the appended sequence $\mathcal{B}_k, x_k$ if $k \in K$. Moreover $s'_r = s_r + |K|$.
   - (ii) (Merging two collections) Let $r, r' \ge 0$, let $(\lambda, p, b)$ be a collection of $r$ Jordan chains of $T$ and $(\lambda', p', b')$ a collection of $r'$ Jordan chains of $T$, with concatenated sequences $c$ and $c'$. If $r \ge 1$ and $r' \ge 1$, let $\lambda''$ and $p''$ be the concatenations of $\lambda$ with $\lambda'$ and of $p$ with $p'$, sequences of length $r + r'$, and let $s''_k$ and $\Lambda''$ be the positions and the index set defined by $p''$. Then there is exactly one function $b'' : \Lambda'' \to V$ with $b''_{k,j} = b_{k,j}$ for $k \le r$ and $b''_{r+k,j} = b'_{k,j}$ for $1 \le k \le r'$. $(\lambda'', p'', b'')$ is a collection of $r + r'$ Jordan chains of $T$ whose $k$th chain is the $k$th chain of $(\lambda, p, b)$ if $k \le r$ and the $k'$th chain of $(\lambda', p', b')$ if $k = r + k'$; moreover $s''_{r+r'} = s_r + s'_{r'}$, and its concatenated sequence is the concatenation of $c$ with $c'$. If $r = 0$ we take $(\lambda', p', b')$, and if $r' = 0$ we take $(\lambda, p, b)$ (the empty collection if both are $0$), as the **merged collection** of the two. Then too the merged collection is a collection of $r + r'$ Jordan chains of $T$, its concatenated sequence is the concatenation of $c$ with $c'$, and its length is $s_r + s'_{r'}$. For $r \ge 1$ and $r' \ge 1$, $(\lambda'', p'', b'')$ is also called the merged collection of the two.
5. (The matrix in a Jordan basis) Let $V$ be finite-dimensional.
   - (i) If $\dim_F V = n \ge 1$ and the concatenated sequence $c$ of a collection $(\lambda, p, b)$ of $r \ge 1$ Jordan chains of $T$ is a basis of $V$, then $s_r = n$ and $[T]_c$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order.
   - (ii) Conversely, let $\dim_F V = n \ge 1$, let $r$ be a natural number, $\lambda_1, \dots, \lambda_r$ a sequence of elements of $F$, $p_1, \dots, p_r$ a sequence of natural numbers with $p_1 + \cdots + p_r = n$, and $\mathcal{C} = C_1, \dots, C_n$ a basis of $V$ such that $[T]_{\mathcal{C}}$ is the Jordan matrix with blocks $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$ in this order. Then for the function $b$ with $b_{k,j} = C_{s_{k-1}+j}$ for $(k, j) \in \Lambda$, $(\lambda, p, b)$ is a collection of Jordan chains of $T$ whose concatenated sequence is $\mathcal{C}$, and hence a Jordan basis of $T$.
   - (iii) The empty collection is a Jordan basis of $T$ exactly when $V = \{0_V\}$. Hence if $\dim_F V \ge 1$ then the number $r$ of chains of a Jordan basis of $T$ is at least $1$, and if $V = \{0_V\}$ then the empty collection is a Jordan basis of $T$.
6. (Chains on an invariant subspace) Let $E$ be a $T$-invariant subspace and $\lambda \in F$. A sequence in $V$ all of whose terms lie in $E$ is a Jordan chain of $T|_E$ belonging to $\lambda$ exactly when it is a Jordan chain of $T$ belonging to $\lambda$. Hence a collection of Jordan chains of $T|_E$ is also a collection of Jordan chains of $T$, and its concatenated sequence and sequence of initial vectors are the same either way.
7. (The real case) If $F = \mathbb{R}$ and $V$ is a vector space, then Jordan chains, initial vectors, end vectors, lengths, Jordan chains of $T$ belonging to $\lambda$, collections of chains with their concatenated sequences and sequences of initial vectors, and Jordan bases are the same as those of the entry on Jordan chains.
:::

## 직관

조르당 사슬은 $N$을 한 번 적용할 때마다 한 칸씩 앞으로 내려가다가 첫 벡터에서 $0_V$로 떨어지는 벡터의 줄입니다.
$$
b_p \to b_{p-1} \to \cdots \to b_2 \to b_1 \to 0_V
$$
선형대수 4 의 [[jordan-chain|조르당 사슬]]은 이것을 실벡터공간에서 정의했고, 이 항목은 같은 정의를 아무 체 위의 벡터공간에서 씁니다. 그래서 $\lambda$에 복소수 $i$를 넣은 "$i$에 속하는 사슬"도 같은 정의의 경우입니다. $\lambda$에 속하는 사슬을 $T$로 다시 쓰면 $Tb_1 = \lambda b_1$, $Tb_{j+1} = b_j + \lambda b_{j+1}$이고((1)의 (i)), 이 식이 조르당 블록의 열이 $\lambda e_1$, $e_j + \lambda e_{j+1}$이라는 것과 맞습니다. 그래서 $V$가 영벡터만으로 된 공간이 아닐 때, 사슬들을 이어 붙인 열이 기저이면 그 기저에서의 행렬이 조르당 행렬이 됩니다((5)의 (i)).

조르당 기저를 만드는 증명은 사슬을 고쳐 가며 진행합니다. 한 사슬의 끝 벡터가 $N$의 상에 들면 그 원상을 끝에 덧붙여 한 칸 긴 사슬을 얻고((2)의 (i)), $N$이 $0_V$로 보내는 $0_V$가 아닌 벡터는 그 자체로 길이 $1$인 사슬입니다((2)의 (ii)). (4)의 (i)과 (ii)는 이 두 조작을 사슬의 모임 전체에 대해 한 번에 하는 것이고, 그때 이어 붙인 열의 길이가 얼마나 늘어나는지도 함께 적습니다.

선형대수 4 의 같은 항목에는 거듭제곱 $N^i$를 쓰는 진술(사슬에 $N^i$를 적용한 꼴과 그 상)과, 거듭제곱으로 증명한 한 사슬의 일차독립이 있었습니다. 이 항목은 체 위의 선형사상의 거듭제곱을 쓰지 않으므로 그 진술들을 두지 않았습니다.

## 성질의 증명

:::proof
정수의 순서는 [[prime-number|소수]] 항목의 (Z1)과 [[well-ordering-principle|정렬 원리]] 항목의 (Z5)–(Z7)로 인용하고, $F$의 계산은 [[ring|환]]의 정의와 [[ring-basic-properties|환의 기본 성질]]의 번호로 인용한다. 정의역이 같은 두 함수는 모든 점에서 값이 같으면 같고([[function|함수]]), 각 자리마다 이미 정해진 원소를 값으로 하는 함수는 [[recursion-theorem|재귀 정리]]의 (1)에 의해 있다. 벡터의 연산은 [[vector-space-over-a-field|체 위의 벡터공간]]의 스칼라배의 조건과 그 (1)로 인용한다. [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (1)의 (i)에 의해 모든 $v$에서 $(T - \lambda i_V)v = Tv - \lambda v$이다. 이것을 아래에서 (가)라 부른다.

**(1).** (i) (가)에 의해 $(T - \lambda i_V)b_1 = 0_V$인 것은 정확히 $Tb_1 - \lambda b_1 = 0_V$, 곧 (군 $(V, +)$에서 양변에 $\lambda b_1$을 더해) $Tb_1 = \lambda b_1$일 때이다. $(T - \lambda i_V)b_{j+1} = b_j$인 것은 정확히 $Tb_{j+1} - \lambda b_{j+1} = b_j$일 때이고, 양변에 $\lambda b_{j+1}$을 더하거나 빼면 이것은 $Tb_{j+1} = b_j + \lambda b_{j+1}$과 같다. 따라서 사슬의 세 조건은 진술의 세 조건과 같다. $b_1 \ne 0_V$이고 $Tb_1 = \lambda b_1$이므로 고윳값과 대각화의 정의에 의해 $b_1$은 $\lambda$에 속하는 고유벡터이고 $\lambda$는 고윳값이다.

(ii) (가)와 체 위의 벡터공간의 (1)의 (i)에 의해 $(T - 0\, i_V)v = Tv - 0v = Tv - 0_V = Tv$이다. 모든 $v$에서 값이 같으므로 $T - 0\, i_V = T$이고, 둘째 문장은 사슬의 정의에서 나온다.

**(2).** (i) [[span-and-independence-over-a-field|체 위의 생성과 일차독립]]의 정의에 의해 덧붙인 열의 처음 $p$개는 $b_1, \dots, b_p$이고 $(p + 1)$번째 항은 $x$이다. $p \ge 1$이므로 첫 항은 $b_1$이고 첫째·둘째 조건이 성립한다. $1 \le j \le p - 1$이면 셋째 조건은 원래 사슬의 것이고, $j = p$이면 $Nx = b_p$가 그 조건이다. (ii) $p = 1$이면 셋째 조건의 $j$가 없으므로 조건은 $v \ne 0_V$와 $Nv = 0_V$뿐이다.

**(3).** (i) [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (1)의 (i)이 앞부분이고, 차례로 이어 붙인 열의 정의가 $c_i = b_{k,j}$이다.

(ii) $(k, j) \in \Lambda$에서 $e_{k,j} = \alpha_{s_{k-1}+j}\, b_{k,j}$로 둔다. [[concatenating-bases|이어 붙인 기저]]의 (2)의 (ii)에 의해 $s_{k-1} + j \in \{1, \dots, n\}$이므로 이것은 함수 $e : \Lambda \to V$를 정한다. $i$번째 항이 $\alpha_i c_i$인 열을 $d$라 하면 모든 $(k, j)$에서 $d_{s_{k-1}+j} = \alpha_{s_{k-1}+j}\, b_{k,j} = e_{k,j}$이므로, 환 위의 조르당 블록과 조르당 행렬의 (1)의 (ii)의 유일성에 의해 $d$는 $e$로 정한 열들을 차례로 이어 붙인 열이다. 덧셈군 $(V, +)$는 아벨군이므로 같은 항목의 (1)의 (iii)에 의해 $\sum_{i=1}^{n} \alpha_i c_i = \sum_{k=1}^{r} w_k$이다. $w_k$는 $j$번째 항이 $\alpha_{s_{k-1}+j}$인 스칼라의 열을 계수로 하는 $\mathcal{B}_k$의 일차결합이므로 생성의 정의에 의해 $\operatorname{span}_F(\mathcal{B}_k)$에 든다.

(iii) (i)에 의해 $c_i = b_{k,j}$이다. $\mathcal{B}_k$는 $\lambda_k$에 속하는 $T$의 사슬이므로 (1)의 (i)에 의해 $j = 1$이면 $Tb_{k,1} = \lambda_k b_{k,1}$이다. $j \ge 2$이면 $(k, j - 1) \in \Lambda$이고 $s_{k-1} + (j - 1) = i - 1$이므로 (i)에 의해 $b_{k,j-1} = c_{i-1}$이며, (1)의 (i)에 의해 $Tb_{k,j} = b_{k,j-1} + \lambda_k b_{k,j} = c_{i-1} + \lambda_k c_i$이다.

(iv) $k, k' \in K$이고 $s_{k-1} + h_k = s_{k'-1} + h_{k'}$이면 $(k, h_k), (k', h_{k'}) \in \Lambda$이므로 (i)의 유일성에 의해 $k = k'$이다. 따라서 각 자리 $i$에서 "$i = s_{k-1} + h_k$인 $k \in K$가 있으면 $a_k$, 없으면 $0$"은 하나로 정해진 원소이고, $\alpha$가 있으며 하나뿐이다. (ii)에 의해 $\sum_{i=1}^{n} \alpha_i c_i = \sum_{k=1}^{r} w_k$이고 $w_k = \sum_{j=1}^{p_k} \alpha_{s_{k-1}+j}\, b_{k,j}$이다. $k \notin K$이면 이 계수가 모두 $0$이므로 [[vector-space-over-a-field|체 위의 벡터공간]]의 (4)의 (v)에 의해 $w_k = 0_V$이다. $k \in K$이면 $j \ne h_k$인 계수가 $0$이므로 같은 (4)의 (v)에 의해 $w_k = a_k b_{k,h_k}$이다. [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (1)의 (iv)의 합의 등식을 덧셈군 $(V, +)$에 쓰면 $\sum_{k=1}^{r} w_k = \sum_{t=1}^{q} w_{\sigma(t)} = \sum_{t=1}^{q} a_{\sigma(t)}\, b_{\sigma(t),h_{\sigma(t)}}$이다. $c$가 기저이면 [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (1)에 의해 좌표는 $\alpha$이다. 끝 문장은 $h_k = p_k$이고 $s_{k-1} + p_k = s_k$인 경우이다([[concatenating-bases|이어 붙인 기저]]의 (2)의 (i)).

**(4).** (i) $(k, j) \in \Lambda'$이면 $j \le p'_k$이고, (Z5)에 의해 $j \le p_k$이거나 $j = p_k + 1$인 것 가운데 정확히 하나이다($p'_k \le p_k + 1$이고 (Z1)과 (Z7)에 의해 $j > p_k$이면 $j \ge p_k + 1$). $j \le p_k$이면 $(k, j) \in \Lambda$이고, $j = p_k + 1$이면 $p'_k = p_k + 1$이므로 $k \in K$이다. 따라서 진술의 값은 모두 정해진 원소이고 $b'$이 있으며, 함수의 같음에 의해 하나뿐이다. $k \notin K$이면 $b'$의 $k$번째 사슬은 $j$번째 항이 $b_{k,j}$인 길이 $p_k$인 열, 곧 $\mathcal{B}_k$이다. $k \in K$이면 그 사슬은 처음 $p_k$개가 $\mathcal{B}_k$이고 $(p_k + 1)$번째 항이 $x_k$인 열, 곧 덧붙인 열 $\mathcal{B}_k, x_k$이고, $(T - \lambda_k i_V)x_k = b_{k,p_k}$이므로 (2)의 (i)을 $N = T - \lambda_k i_V$에 쓰면 $\lambda_k$에 속하는 $T$의 사슬이다. 따라서 $(\lambda, p', b')$는 모임이다.

길이: $k \in K$이면 $u_k = 1$, $k \notin K$이면 $u_k = 0$인 정수의 열 $u$를 잡으면 모든 $k$에서 $p'_k = p_k + u_k$이다. 이어 붙인 기저의 (2)의 $s_k$는 실수의 합이고 [[finite-sums-in-a-ring|환의 유한 합]]의 (10)에 의해 덧셈군 $(\mathbb{R}, +)$에서의 합이므로, 그 (6)의 (i)에 의해 $s'_r = \sum_{k=1}^{r} (p_k + u_k) = s_r + \sum_{k=1}^{r} u_k$이다. 환 위의 조르당 블록과 조르당 행렬의 (1)의 (iv)에 의해 치역이 $K$인 순증가 $\sigma : \{1, \dots, q\} \to \{1, \dots, r\}$가 있고 $q = |K|$이며, $k \notin K$이면 $u_k = 0$이므로 $\sum_{k=1}^{r} u_k = \sum_{t=1}^{q} u_{\sigma(t)}$이다. 모든 항이 $1$이므로 이 합은 $t$에 대한 귀납과 환의 유한 합의 (1), (2)에 의해 $q$이다. 따라서 $s'_r = s_r + |K|$이다.

(ii) 먼저 (나) $0 \le k \le r$이면 $s''_k = s_k$이고, $0 \le k \le r'$이면 $s''_{r+k} = s_r + s'_k$임을 보인다. $k \le r$이면 $p''$의 처음 $k$개는 $p$의 처음 $k$개이므로 두 합이 같다. 둘째 식은 $k$에 대한 귀납으로, $k = 0$이면 $s''_r = s_r = s_r + 0$이고, $k + 1 \le r'$이면 이어 붙인 기저의 (2)의 (i)에 의해 $s''_{r+k+1} = s''_{r+k} + p''_{r+k+1} = (s_r + s'_k) + p'_{k+1} = s_r + s'_{k+1}$이다([[real-number-arithmetic|(K2)]]). 특히 $s''_{r+r'} = s_r + s'_{r'}$이다.

$(k, j) \in \Lambda''$이면 $k \le r$일 때 $j \le p''_k = p_k$이므로 $(k, j) \in \Lambda$이고, $k = r + k'$일 때 $j \le p'_{k'}$이므로 $(k', j) \in \Lambda'$이다. (Z5)에 의해 두 경우 가운데 정확히 하나이므로 진술의 값을 갖는 $b''$가 있고, 함수의 같음에 의해 하나뿐이다. $k \le r$이면 $b''$의 $k$번째 사슬은 $j$번째 항이 $b_{k,j}$인 열이고 $\lambda''_k = \lambda_k$이므로 $\lambda''_k$에 속하는 $T$의 사슬이다. $k = r + k'$이면 $j$번째 항이 $b'_{k',j}$인 열이고 $\lambda''_k = \lambda'_{k'}$이므로 같다.

$c$와 $c'$을 이어 붙인 열을 $d$라 하자. 길이는 $s_r + s'_{r'} = s''_{r+r'}$이다((나)). $(k, j) \in \Lambda''$이고 $k \le r$이면 (나)와 이어 붙인 기저의 (2)의 (ii), (i)에 의해 $s''_{k-1} + j = s_{k-1} + j \le s_k \le s_r$이므로 $d_{s''_{k-1}+j} = c_{s_{k-1}+j} = b_{k,j} = b''_{k,j}$이다. $k = r + k'$($k' \ge 1$)이면 $s''_{k-1} + j = s_r + (s'_{k'-1} + j)$이고 $1 \le s'_{k'-1} + j \le s'_{r'}$이므로 $d_{s''_{k-1}+j} = c'_{s'_{k'-1}+j} = b'_{k',j} = b''_{k,j}$이다. 환 위의 조르당 블록과 조르당 행렬의 (1)의 (ii)의 유일성에 의해 $d$가 $(\lambda'', p'', b'')$의 이어 붙인 열이다.

$r = 0$이면 합친 모임은 $T$의 조르당 사슬 $r'$개의 모임 $(\lambda', p', b')$(또는 빈 모임)이고, $c$는 빈 열이므로 이어 붙인 열의 정의에 의해 $c$와 $c'$을 이어 붙인 열은 $c'$이며 그 길이는 $0 + s'_{r'}$이다. $r' = 0$이어도 같다.

**(5).** (i) $c$는 길이 $s_r$인 기저이므로 [[dimension-over-a-field|체 위의 차원]]의 (4)에 의해 $s_r = n$이다. 블록이 차례로 $J_{p_1}(\lambda_1), \dots, J_{p_r}(\lambda_r)$인 조르당 행렬을 $M$이라 하고, $l \in \{1, \dots, n\}$을 (3)의 (i)로 $l = s_{k-1} + j$라 쓰자. [[matrix-in-bases-over-a-field|체 위의 기저에 관한 행렬과 닮음]]의 (2)에 의해 $[T]_c$의 $l$번째 열은 $[Tc_l]_c$이다. (3)의 (iii)과 같은 항목의 (1)에 의해 $j = 1$이면 $[Tc_l]_c = [\lambda_k c_l]_c = \lambda_k e_l$이고, $j \ge 2$이면 $[Tc_l]_c = [c_{l-1}]_c + \lambda_k [c_l]_c = e_{l-1} + \lambda_k e_l$이다. 환 위의 조르당 블록과 조르당 행렬의 (3)의 (ii)에 의해 이것은 $M$의 $l$번째 열이다. 모든 열이 같으므로 [[matrix-over-a-ring|환 위의 행렬]]의 (2)의 (ii)에 의해 $[T]_c = M$이다.

(ii) $p_1 + \cdots + p_r = n$은 $s_r = n$이다. $(k, j) \in \Lambda$이면 이어 붙인 기저의 (2)의 (ii)에 의해 $l = s_{k-1} + j \in \{1, \dots, n\}$이므로 $b$가 있다. 기저에 관한 행렬의 (2)와 환 위의 조르당 블록과 조르당 행렬의 (3)의 (ii)에 의해 $[TC_l]_{\mathcal{C}}$는 $j = 1$이면 $\lambda_k e_l$이고 $j \ge 2$이면 $e_{l-1} + \lambda_k e_l$이다. 기저에 관한 행렬의 (1)에 의해 $[\lambda_k C_l]_{\mathcal{C}} = \lambda_k e_l$이고 $[C_{l-1} + \lambda_k C_l]_{\mathcal{C}} = e_{l-1} + \lambda_k e_l$이며, 같은 (1)에 의해 좌표벡터가 같은 두 벡터는 같다. 따라서 $j = 1$이면 $TC_l = \lambda_k C_l$이고 $j \ge 2$이면 $TC_l = C_{l-1} + \lambda_k C_l$이다. 기저는 일차독립이므로 생성과 일차독립의 (3)의 (i)에 의해 $C_{s_{k-1}+1} \ne 0_V$이다. $j \ge 2$이면 $C_{l-1} = b_{k,j-1}$이므로 (1)의 (i)에 의해 각 $\mathcal{B}_k$는 $\lambda_k$에 속하는 $T$의 사슬이다. 모든 $(k, j)$에서 $C_{s_{k-1}+j} = b_{k,j}$이므로 환 위의 조르당 블록과 조르당 행렬의 (1)의 (ii)의 유일성에 의해 $\mathcal{C}$가 이어 붙인 열이다.

(iii) 빈 모임의 이어 붙인 열은 빈 열이고, [[basis-over-a-field|체 위의 기저와 좌표]]의 (2)에 의해 빈 열이 $V$의 기저인 것은 정확히 $V = \{0_V\}$일 때이다. 체 위의 차원의 (6)에 의해 $\dim_F V \ge 1$이면 $V \ne \{0_V\}$이다.

**(6).** 생성과 일차독립의 (1)의 (ii)에 의해 부분공간 $E$의 연산은 $V$의 연산을 제한한 것이고 $E$의 영벡터는 $0_V$이다. [[invariant-subspace-over-a-field|체 위의 불변 부분공간과 제한]]의 (3)의 (ii)에 의해 $(T - \lambda i_V)|_E = T|_E - \lambda i_E$이므로, $v \in E$에서 $(T|_E - \lambda i_E)v = (T - \lambda i_V)v$이다. 따라서 모든 항이 $E$에 드는 열에 대하여 두 사슬의 세 조건은 글자 그대로 같다. 모임의 각 사슬에 이것을 쓰면 둘째 문장이 나오고, 이어 붙인 열과 첫 벡터의 열은 같은 함수 $b$로 정해지므로 같다.

**(7).** [[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]의 (6)에 의해 $L(V, V)$와 그 연산은 [[jordan-chain|조르당 사슬]]이 쓰는 것과 같고, 고윳값과 대각화의 (9)에 의해 $T - \lambda i_V$도 같다. 따라서 사슬의 세 조건은 글자 그대로 같고, 첫 벡터, 끝 벡터, 길이, $\lambda$에 속하는 사슬, 모임도 같다. 두 항목의 자리와 $\Lambda$는 모두 이어 붙인 기저의 (2)로 정하고, 환 위의 조르당 블록과 조르당 행렬의 (7)에 의해 두 항목의 차례로 이어 붙인 열은 같으므로 이어 붙인 열과 첫 벡터의 열도 같다. 기저의 (7)과 차원의 (7)에 의해 기저와 유한차원도 같은 뜻이므로 조르당 기저도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[i 에 속하는 길이 2 인 사슬]
복소수 자리에 쓴 실수는 [[complex-field]]의 (3)의 약속대로 읽습니다. $F = \mathbb{C}$이고
$$
A = \begin{pmatrix} 1 + 2i & 1 \\ -2i & -1 \end{pmatrix}, \qquad T = T_A
$$
라 합시다([[matrices-and-linear-maps-over-a-field|체 위의 행렬과 선형사상]]). [[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)에 의해 $T - i\, i_{\mathbb{C}^2} = T_{A - iI_2}$이고
$$
A - iI_2 = \begin{pmatrix} 1 + i & 1 \\ -2i & -1 - i \end{pmatrix}
$$
입니다. $b_2 = (1, 0)$, $b_1 = (A - iI_2)b_2 = (1 + i, -2i)$로 두면 $b_1 \ne 0$이고
$(A - iI_2)b_1$의 첫째 값은 $(1 + i)^2 - 2i = 2i - 2i = 0$이고, 둘째 값은 $-2i(1 + i) + (-1 - i)(-2i) = -2i - 2i^2 + 2i + 2i^2 = 0$입니다. 따라서 $b_1, b_2$는 $i$에 속하는 $T$의 사슬입니다. (1)의 (i)의 식으로 다시 쓰면 $Ab_1 = ib_1$이고 $Ab_2 = (1 + 2i, -2i) = b_1 + ib_2$입니다.

$\alpha b_1 + \beta b_2 = (\alpha(1 + i) + \beta,\ -2i\alpha) = 0$이면 $\alpha = 0$이고 그다음 $\beta = 0$이므로 $b_1, b_2$는 일차독립이고, [[dimension-over-a-field|체 위의 차원]]의 (6)에 의해 $\dim_{\mathbb{C}} \mathbb{C}^2 = 2$이므로 [[basis-extension-over-a-field|체 위의 기저로 늘리기]]의 (3)에 의해 $\mathbb{C}^2$의 기저입니다. 이 사슬 하나로 된 모임은 $T$의 조르당 기저이고, (5)의 (i)에 의해 그 기저에서의 행렬은 $J_2(i)$입니다.
:::

:::counterexample[Hefferon 의 string 의 순서로 늘어놓은 열의 예]
같은 $A$에서 순서를 바꾼 열 $u_1 = (1, 0)$, $u_2 = (1 + i, -2i)$를 생각합시다. 둘째 항이 첫째 항의 상이 되게 늘어놓은 것입니다. $(A - iI_2)u_1 = (1 + i, -2i) \ne 0$이므로 둘째 조건이 깨져서 이 열은 $i$에 속하는 $T$의 사슬이 아닙니다. 이 항목의 사슬은 $T - \lambda i_V$가 보내는 방향과 반대로, 핵에 드는 벡터를 첫 벡터로 둡니다.
:::

## 확인 질문

:::check[모든 사슬의 길이가 1 인 조르당 기저는 어떤 기저이고 그 기저에서의 행렬은 무엇인가?]
(2)의 (ii)와 (1)의 (i)에 의해 길이 $1$인 열 $v$가 $\lambda$에 속하는 $T$의 사슬인 것은 정확히 $v \ne 0_V$이고 $Tv = \lambda v$, 곧 $v$가 $\lambda$에 속하는 고유벡터일 때입니다. 따라서 그런 조르당 기저의 이어 붙인 열은 고유벡터로 된 기저이고, $\dim_F V = n \ge 1$이면 (5)의 (i)과 [[jordan-block-over-a-ring|환 위의 조르당 블록과 조르당 행렬]]의 (4)의 (ii)에 의해 그 기저에서의 행렬은 $\operatorname{diag}(\lambda_1, \dots, \lambda_n)$입니다.
:::

:::check[(4)의 (i)에서 K 가 공집합이면 새 모임은 무엇인가?]
$K = \emptyset$이면 모든 $k$에서 $p'_k = p_k$이므로 $\Lambda' = \Lambda$이고, $b'$은 모든 $(k, j)$에서 $b_{k,j}$와 같은 값을 가지므로 $b' = b$입니다. 새 모임은 원래 모임 그대로이고, $s'_r = s_r + 0$입니다.
:::
