---
title: 원시 비음행렬의 거듭제곱
title_en: Powers of a Primitive Nonnegative Matrix
aliases: [원시 비음행렬의 극한 정리, 페론 사영, 지배 고윳값, limit of powers of a primitive matrix, Perron projection, dominant eigenvalue]
kind: theorem
field: linear-algebra
msc: ["15B48", "15A18"]
level: undergrad
summary: 기약 비음행렬을 페론 근으로 나누어 거듭제곱하면, 그 행렬이 원시 비음행렬일 때만 수렴한다. 원시라는 것은 페론 근이 아닌 고윳값의 절댓값이 모두 페론 근보다 작다는 것과도 같다. 극한은 오른쪽과 왼쪽의 페론 벡터로 만든 행렬이고 성분이 모두 양수이다. 그래서 0 이상이고 영벡터가 아닌 벡터에서 출발하면 성분의 비율은 출발점과 상관없이 페론 벡터의 비율로 다가간다.
requires: [stochastic-matrix, componentwise-order-on-rn, standard-inner-product, irreducible-nonnegative-matrix, perron-frobenius-theorem, limit-of-matrix-sequence, matrix-over-a-ring, order-properties-of-reals, finite-sum-of-reals, complex-finite-sum, matrix-product-over-a-ring, eigenvalue-over-a-field, modulus-of-complex-number, comparison-of-perron-roots, linearity-and-order-of-finite-sums, mathematical-induction, powers-of-a-matrix-and-spectral-radius, standard-basis, limit-of-sum-and-product, limit-of-sequence]
proof: full
sources:
  - ref: li-schneider-perron-frobenius
    loc: "2절의 원시의 정의와 Theorem 2.3, Theorem 2.4, p.4; 그 뒤에서 원시라는 가정을 뺄 수 없다고 한 문단, p.5; 5절의 기약 행렬에서 주기적인 극한을 말한 문단, p.10, 마지막 예, p.11"
    checked: original
    note: "출처는 절댓값이 ρ(P) 인 고윳값이 하나뿐이라는 것을 원시의 정의로 삼고, P^k 이 양인 k 가 있다는 것과 동치라고 다른 책을 인용해 적는다(p.4). 이것이 (1)의 (가)와 (나)의 동치이다. Theorem 2.3 은 v^t u = 1 로 맞춘 왼쪽·오른쪽 페론 벡터로 (P/r)^k → uv^t 라는 것이고 (2)에 해당한다. 출처의 v 와 u 는 이 항목의 u 와 v 이고, 이 항목은 둘을 맞추지 않고 ⟨u, v⟩ 로 나눈다. Theorem 2.4 는 x_k = P^k x_0 에 대하여 x_k/r^k 의 극한을 적은 것으로 (3)의 (i)에 해당하고, 이어서 성분의 합 |x_k| 의 극한을 r < 1, r = 1, r > 1 로 나누어 적는다. 둘째 확인 질문이 이것과 같은 내용이다. 5절의 마지막 예(p.11)는 기약이지만 원시가 아니어서 (P/ρ(P))^k w 가 수렴하지 않는 5 × 5 행렬이다. 5절(p.10)은 P 가 기약이기만 하면 어떤 양의 정수 d 가 있어 P^d 이 원시 행렬들의 직합이고, i 마다 x_(kd+i)/r^k 의 극한이 있다고 다른 책을 인용해 적는다. 반례 '박자가 사라지지 않는 행렬' 은 이것이 d = 2 로 나타나는 경우이다."
  - ref: bratus-replicator-systems
    loc: "1.5절 본문의 Theorem 1.5.1 앞 문단, p.24, Theorem 1.5.1 과 그 증명의 비율의 극한, p.24"
    checked: original
    note: "출처는 원시 비음행렬에 λ > |λ_j| 인 지배 고윳값이 있고 A^k/λ^k 이 오른쪽·왼쪽 고유벡터의 곱 vw^⊤ 로 수렴한다고 증명 없이 적는다. v 와 w 의 크기를 맞추는 조건은 적혀 있지 않다. 이 항목은 ⟨u, v⟩ 로 나누어 크기와 상관없는 꼴로 적었다. Theorem 1.5.1 의 증명에 나오는 p(t) 의 극한이 (3)의 (ii)와 같은 계산이다."
  - ref: baez-biamonte-stochastic-mechanics
    loc: "16.4절의 Theorem 30, p.160; 16.6절의 Theorem 33 뒤의 문단과 2 × 2 행렬, p.161"
    checked: original
    note: "Theorem 30 은 성분이 모두 양수인 행렬에서 r 이 아닌 고윳값이 |λ| < r 이라는 것이고, (1)의 (가)에서 (나)로 가는 쪽의 특별한 경우이다. 반례 '박자가 사라지지 않는 행렬' 의 행렬은 16.6절(p.161)에서 −1 도 고윳값인 기약 비음행렬로 든 것과 같다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 경계에서 거짓이던 설명 문장 다섯과 출처의 위치·대응 네 곳을 고쳤다. 지휘자가 진술·증명과 반례를 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
행렬의 $O$와 $A > O$는 [[stochastic-matrix|확률벡터와 전이행렬]]의 성분별 순서, $\mathbb{R}^n$의 $x \ge 0$은 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]의 것이다. 기약 비음행렬과 원시 비음행렬은 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], 페론 근, 페론 벡터, 왼쪽 페론 벡터는 [[perron-frobenius-theorem|페론–프로베니우스 정리]], 행렬열의 수렴은 [[limit-of-matrix-sequence|행렬열의 극한]]의 것이고, $\iota(A)$는 실행렬을 복소수로 옮긴 행렬([[matrix-over-a-ring|환 위의 행렬]]의 (8))이다.

$n$이 자연수이고 $A$가 $n \times n$ 기약 비음행렬이며, $r$이 그 페론 근, $v$가 페론 벡터, $u$가 왼쪽 페론 벡터라 하자. $\langle u, v \rangle > 0$이므로
$$
p_{i,j} = \frac{v_i\,u_j}{\langle u, v \rangle}
$$
로 $n \times n$ 행렬 $P$를 정한다. $v > 0$, $u > 0$이므로 $P > O$이다. $P$는 $v$와 $u$를 어떻게 골랐는지에 기대지 않는다.

1. (원시인 것의 판정) 다음 셋은 서로 동치이다.
   - (가) $A$는 원시 비음행렬이다.
   - (나) $\iota(A)$의 고윳값 $\lambda$가 $\lambda \ne r$이면 $|\lambda| < r$이다.
   - (다) 행렬열 $\bigl((r^{-1}A)^k\bigr)_{k \ge 0}$은 수렴한다.
2. (극한) $A$가 원시이면 $(r^{-1}A)^k$은 $k \to \infty$일 때 $P$로 수렴한다.
3. (벡터에 되풀이해 곱하기) $A$가 원시이고 $x \in \mathbb{R}^n$이라 하자. $s(y) = y_1 + \cdots + y_n$으로 쓴다.
   - (i) 모든 $i$에서 $k \to \infty$일 때
     $$
     \frac{(A^kx)_i}{r^k} \to \frac{\langle u, x \rangle}{\langle u, v \rangle}\,v_i
     $$
     이다. $x \ge 0$, $x \ne 0$이면 오른쪽은 양수이다.
   - (ii) $x \ge 0$, $x \ne 0$이면 모든 $k \ge 0$에서 $s(A^kx) > 0$이고, 모든 $i$에서 $k \to \infty$일 때
     $$
     \begin{aligned}
     \frac{(A^kx)_i}{s(A^kx)} &\to \frac{v_i}{s(v)}, \\
     \frac{s(A^{k+1}x)}{s(A^kx)} &\to r
     \end{aligned}
     $$
     이다. 두 극한은 $x$에 기대지 않는다.
:::

:::english
For matrices, $O$ and $A > O$ refer to the entrywise order; for vectors in $\mathbb{R}^n$, $x \ge 0$ refers to the componentwise order; and $\langle \cdot, \cdot \rangle$ is the standard inner product. Irreducible and primitive nonnegative matrices, the Perron root, Perron vectors and left Perron vectors, and convergence of a sequence of matrices are as in the corresponding items, and $\iota(A)$ is the real matrix $A$ regarded as a complex matrix.

Let $n$ be a natural number, let $A$ be an irreducible nonnegative $n \times n$ matrix with Perron root $r$, let $v$ be a Perron vector and $u$ a left Perron vector. Since $\langle u, v \rangle > 0$, we can define an $n \times n$ matrix $P$ by
$$
p_{i,j} = \frac{v_i\,u_j}{\langle u, v \rangle}.
$$
Since $v > 0$ and $u > 0$, we have $P > O$. The matrix $P$ does not depend on the choice of $v$ and $u$.

1. (Criteria for primitivity) The following three statements are equivalent.
   - (a) $A$ is primitive.
   - (b) Every eigenvalue $\lambda$ of $\iota(A)$ with $\lambda \ne r$ satisfies $|\lambda| < r$.
   - (c) The sequence of matrices $\bigl((r^{-1}A)^k\bigr)_{k \ge 0}$ converges.
2. (The limit) If $A$ is primitive, then $(r^{-1}A)^k$ converges to $P$ as $k \to \infty$.
3. (Repeated multiplication of a vector) Let $A$ be primitive and $x \in \mathbb{R}^n$. Write $s(y) = y_1 + \cdots + y_n$.
   - (i) For every $i$, as $k \to \infty$,
     $$
     \frac{(A^kx)_i}{r^k} \to \frac{\langle u, x \rangle}{\langle u, v \rangle}\,v_i.
     $$
     If $x \ge 0$ and $x \ne 0$, the right-hand side is positive.
   - (ii) If $x \ge 0$ and $x \ne 0$, then $s(A^kx) > 0$ for all $k \ge 0$, and for every $i$, as $k \to \infty$,
     $$
     \begin{aligned}
     \frac{(A^kx)_i}{s(A^kx)} &\to \frac{v_i}{s(v)}, \\
     \frac{s(A^{k+1}x)}{s(A^kx)} &\to r.
     \end{aligned}
     $$
     Neither limit depends on $x$.
:::

## 직관

잉크 몇 방울을 물에 떨어뜨리고 같은 방법으로 계속 저으면, 어디에 떨어뜨렸든 결국 같은 무늬로 퍼집니다. 원시 비음행렬을 되풀이해 곱하는 일도 이와 비슷합니다. 출발한 벡터 $x$의 모양은 잊히고 페론 벡터 $v$의 비율만 남습니다. 남는 정보는 전체의 크기 하나이고, 그 크기를 정하는 수가 $\langle u, x \rangle$입니다. 왼쪽 페론 벡터의 $j$번째 성분은 $j$번 자리에 놓인 한 단위가 먼 훗날의 크기에 얼마나 이바지하는지를 잽니다.

까닭은 고윳값의 크기에 있습니다. $A$를 $r$로 나누면 $v$ 방향은 그대로이고, 나머지 고윳값은 절댓값이 $1$보다 작아져 거듭할수록 사라집니다. $P$는 $v$ 방향만 남기고 나머지를 지우는 행렬입니다. 증명에서는 고유벡터로 된 기저를 쓰지 않습니다. 그런 기저가 없을 수도 있기 때문입니다. 대신 $r^{-1}A - P$의 스펙트럼 반지름이 $1$보다 작다는 것을 보입니다.

기약이지만 원시가 아니면 젓는 동작에 박자가 있어 무늬가 번갈아 나타날 수 있습니다(아래 반례). 절댓값이 $r$인 다른 고윳값이 그 박자를 만듭니다.

원시 비음행렬인 전이행렬에서는 $r = 1$이고 모든 성분이 $1$인 벡터가 $v$입니다. 그러면 $P$의 모든 행은 $u$를 성분의 합으로 나눈 것이 되어, (2)는 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]에서 극한 행렬의 모든 행이 같은 확률벡터라는 결론과 같아집니다. 그 정리는 성분의 최댓값과 최솟값의 차를 직접 줄여 수렴의 빠르기까지 어림했고, 여기서는 행 합의 조건을 없앤 대신 빠르기를 말하지 않습니다.

## 증명

:::idea
(가)이면 절댓값이 $r$인 고윳값의 고유벡터 $z$에서 삼각부등식이 모두 등식이 되고, $A^k > O$이므로 $z$의 성분이 모두 한 방향을 가리킨다. 그래서 그 고윳값은 $r$뿐이다. (나)이면 $A_1 = r^{-1}A - P$의 거듭제곱이 $(r^{-1}A)^k - P$와 같고 $\operatorname{spr}(A_1) < 1$이어서 $O$로 간다. (다)이면 극한의 열이 모두 $v$의 배수여서 극한이 $P > O$이고, 지수가 크면 거듭제곱의 성분도 모두 양수이다.
:::

:::hint
$AP$, $PA$, $P^2$을 계산해 보세요.
:::

:::hint
양수 $m_1, \dots, m_n$과 복소수 $z_1, \dots, z_n$에서 $|m_1z_1 + \cdots + m_nz_n| = m_1|z_1| + \cdots + m_n|z_n|$이면 $z_j$들은 어떻게 놓여 있을까요?
:::

:::proof
"기약 (k)"는 [[irreducible-nonnegative-matrix|기약 비음행렬과 원시 비음행렬]], "페론 (k)"는 [[perron-frobenius-theorem|페론–프로베니우스 정리]], "극한 (k)"는 [[limit-of-matrix-sequence|행렬열의 극한]], "성분별 (k)"는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 번호이다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 계산하고, $\sum$은 [[finite-sum-of-reals|실수의 유한 합]]과 [[complex-finite-sum|복소수의 유한 합]]이다. $G = r^{-1}A$로 쓴다. 페론 (1)에 의해 $r > 0$이다.

**$P$의 성질.** 다른 페론 벡터는 $cv$, 다른 왼쪽 페론 벡터는 $du$ 꼴이고($c, d > 0$. 페론 (2)를 $A$와 $A^T$에 쓴다) $v_iu_j$와 $\langle u, v \rangle$가 모두 $cd$배가 되므로 $P$는 바뀌지 않는다. 모든 $x \in \mathbb{R}^n$에서
$$
\begin{aligned}
(Px)_i &= \sum_{j=1}^{n} \frac{v_iu_j}{\langle u, v \rangle}\,x_j \\
&= \frac{\langle u, x \rangle}{\langle u, v \rangle}\,v_i
\end{aligned}
$$
이므로 $Px = \frac{\langle u, x \rangle}{\langle u, v \rangle}\,v$이다. 특히 $Pv = v$이다. $Gv = v$이고 페론 (1)에 의해 $\langle u, Gx \rangle = \langle u, x \rangle$이므로 모든 $x$에서 $GPx = Px$, $PGx = Px$, $PPx = Px$이다. 따라서 [[matrix-product-over-a-ring|환 위의 행렬의 곱과 전치]]의 (2)와 (3)에 의해
$$
GP = PG = P^2 = P
$$
이다. 이 식을 $P$의 등식이라 부른다.

**(가)이면 (나).** $A^m > O$인 $m \ge 1$을 잡는다. $\iota(A)$의 고윳값은 모두 절댓값이 $r$ 이하이므로, $|\lambda| = r$인 고윳값 $\lambda$가 $r$임을 보이면 된다. $\iota(A)z = \lambda z$, $z \ne 0$이라 하고([[eigenvalue-over-a-field|체 위의 고윳값과 대각화]]의 (2)) $i$번째 값이 $|z_i|$인 $\mathbb{R}^n$의 원소를 $|z|$라 하자. [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)와 복소수의 유한 합의 (7)에 의해
$$
\begin{aligned}
r|z_i| &= \Bigl| \sum_{j=1}^{n} \iota(a_{i,j})\,z_j \Bigr| \\
&\le \sum_{j=1}^{n} a_{i,j}\,|z_j|
\end{aligned}
$$
이므로 $r|z| \le A|z|$이다. [[comparison-of-perron-roots|페론 근의 비교]]의 (2)의 (i)에 의해 $A|z| = r|z|$이고, 페론 (4)에 의해 $|z| > 0$이다. 되풀이하면 $A^m|z| = r^m|z|$이고 $\iota(A)^mz = \lambda^mz$이다. $A^m$의 첫째 행의 성분을 $q_1, \dots, q_n$이라 하면 모두 양수이고, $S = \sum_{j=1}^{n} \iota(q_j)\,z_j$는 $\iota(A)^mz = \iota(A^m)z$의 첫째 성분 $\lambda^mz_1$이므로
$$
\begin{aligned}
|S| &= r^m|z_1| \\
&= \sum_{j=1}^{n} q_j\,|z_j| > 0
\end{aligned}
$$
이다. $\omega = S/|S|$로 두면 $|\omega| = 1$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (2)에 의해 $\overline{\omega}\omega = 1$이므로 $\overline{\omega}S = |S|$이다. 양변의 실수부를 구하면
$$
\begin{aligned}
|S| &= \sum_{j=1}^{n} q_j \operatorname{Re}(\overline{\omega}z_j) \\
&\le \sum_{j=1}^{n} q_j\,|\overline{\omega}z_j| \\
&= \sum_{j=1}^{n} q_j\,|z_j| = |S|
\end{aligned}
$$
이다. 부등식은 복소수의 절댓값의 (6)에서 나온다. 양 끝이 같고 모든 $q_j > 0$이므로, [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (7)에 의해 모든 $j$에서 $\operatorname{Re}(\overline{\omega}z_j) = |\overline{\omega}z_j|$이다. 그러면 복소수의 절댓값의 (1)에 의해 $\overline{\omega}z_j$의 허수부는 $0$이고, $\overline{\omega}z_j = |z_j|$, 곧 $z_j = \omega|z_j|$이다. 따라서 $z = \omega\,\iota(|z|)$이고
$$
\begin{aligned}
\lambda z &= \iota(A)z = \omega\,\iota(A|z|) \\
&= \omega\,\iota(r|z|) = rz
\end{aligned}
$$
이다. $z \ne 0$이므로 $\lambda = r$이다.

**(나)이면 $G^k$은 $P$로 수렴한다.** $A_1 = G - P$라 하자. 모든 $k \ge 1$에서 $A_1^k = G^k - P$임을 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 1$이면 정의이다. $k$에서 성립하면, $P$의 등식에서 $G^kP = P$이므로
$$
\begin{aligned}
A_1^{k+1} &= (G^k - P)(G - P) \\
&= G^{k+1} - G^kP - PG + P^2 \\
&= G^{k+1} - P
\end{aligned}
$$
이다.

$\operatorname{spr}(A_1) < 1$임을 보인다. $\mu$가 $\iota(A_1)$의 고윳값이고 $\iota(A_1)z = \mu z$, $z \ne 0$이라 하자. $\mu = 0$이면 $|\mu| < 1$이다. $\mu \ne 0$이라 하자. $P$의 등식에 의해 $PA_1 = PG - P^2 = O$이므로 $\mu\,\iota(P)z = \iota(P)\iota(A_1)z = \iota(PA_1)z = 0$이고 $\iota(P)z = 0$이다. 따라서 $\iota(G)z = \iota(A_1)z + \iota(P)z = \mu z$이고 $\iota(A)z = r\mu z$이다. 곧 $r\mu$는 $\iota(A)$의 고윳값이다. $r\mu = r$이라면 페론 (2)에 의해 $z = c\,\iota(v)$인 복소수 $c$가 있고 $\iota(P)z = c\,\iota(Pv) = c\,\iota(v) = z \ne 0$이 되어 모순이다. 그러므로 $r\mu \ne r$이고 (나)에 의해 $r|\mu| = |r\mu| < r$, 곧 $|\mu| < 1$이다.

[[powers-of-a-matrix-and-spectral-radius|스펙트럼 반지름과 행렬의 거듭제곱]]의 (2)에 의해 $A_1^k$은 $O$로 수렴한다. $k \ge 1$에서 $G^k = A_1^k + P$이므로 극한 (2)의 (ii)와 (v)에 의해 $G^k$은 $P$로 수렴한다. 특히 (나)이면 (다)이다.

**(다)이면 (가).** $G^k$의 극한을 $L$이라 하자. $G^{k+1} = GG^k$에서 $k \to \infty$로 두면, 왼쪽은 극한 (2)의 (v)에 의해 $L$로, 오른쪽은 극한 (2)의 (iii)에 의해 $GL$로 수렴하므로 $L = GL$, 곧 $AL = rL$이다. $L$의 $j$번째 열을 $l_j$라 하면 $Al_j = rl_j$이므로 페론 (2)에 의해 $l_j = c_jv$인 실수 $c_j$가 있다. 한편 [[standard-basis|표준기저]]의 $e_j$에 대하여 모든 $k$에서 $\langle u, G^ke_j \rangle = \langle u, e_j \rangle = u_j$이다. $G^ke_j$는 $G^k$의 $j$번째 열이므로 각 성분은 $l_j$의 성분으로 수렴하고, 극한 (2)의 (i)과 [[limit-of-sum-and-product|극한의 사칙연산]]의 (5)에 의해 $\langle u, l_j \rangle = u_j$이다. 그러므로 $c_j = u_j / \langle u, v \rangle$이고 $L = P > O$이다.

$i$, $j$마다 $(G^k)_{i,j}$는 양수 $p_{i,j}$로 수렴하므로, [[limit-of-sequence|수열의 극한]]의 정의에서 $\varepsilon = p_{i,j}$로 두면 $k \ge K_{i,j}$일 때 $(G^k)_{i,j} > 0$인 자연수 $K_{i,j}$가 있다. $K$를 이 $n^2$개의 수 가운데 가장 큰 것이라 하면 $G^K > O$이고 $A^K = r^KG^K > O$이다. 따라서 $A$는 원시이다. 이것으로 (1)이 증명되었고, $A$가 원시이면 (나)가 성립하므로 (2)도 증명되었다.

**(3)의 증명.** (i) $(A^kx)_i / r^k = (G^kx)_i$는 $j$번째 항이 $(G^k)_{i,j}x_j$인 합이다. (2), 극한의 사칙연산의 (5), 극한 (2)의 (i)에 의해 이것은 $(Px)_i = \frac{\langle u, x \rangle}{\langle u, v \rangle}\,v_i$로 수렴한다. $x \ge 0$, $x \ne 0$이면 성분별 (5)의 (ii)에 의해 $\langle u, x \rangle > 0$이므로 극한은 양수이다.

(ii) $x \ge 0$, $x \ne 0$이면 기약 (4)의 (i)을 되풀이해 모든 $k \ge 0$에서 $A^kx \ge 0$, $A^kx \ne 0$이고, 따라서 $s(A^kx) > 0$이다. $\gamma = \langle u, x \rangle / \langle u, v \rangle > 0$이라 하면 (i)과 극한 (2)의 (i)에 의해 $s(A^kx)/r^k$은 $\gamma s(v) > 0$으로 수렴한다. 극한의 사칙연산의 (4)에 의해
$$
\frac{(A^kx)_i}{s(A^kx)} = \frac{(A^kx)_i / r^k}{s(A^kx) / r^k}
$$
는 $\gamma v_i / (\gamma s(v)) = v_i / s(v)$로 수렴하고,
$$
\frac{s(A^{k+1}x)}{s(A^kx)} = r \cdot \frac{s(A^{k+1}x) / r^{k+1}}{s(A^kx) / r^k}
$$
은 $r \cdot 1 = r$로 수렴한다.
:::

## 예시와 반례

:::example[성분의 비율이 2 대 3 으로 다가가는 행렬]
$A = \begin{pmatrix} 1 & 2 \\ 3 & 2 \end{pmatrix}$는 $A > O$이므로 원시입니다. 페론 근은 $4$, $v = (2, 3)$, $u = (1, 1)$이고 $\langle u, v \rangle = 5$이므로
$$
P = \frac{1}{5}\begin{pmatrix} 2 & 2 \\ 3 & 3 \end{pmatrix}
$$
입니다. $x = (1, 0)$에서 출발하면 $Ax = (1, 3)$, $A^2x = (7, 9)$, $A^3x = (25, 39)$, $A^4x = (103, 153)$입니다. 성분의 합은 $4$, $16$, $64$, $256$으로 매번 정확히 $4$배가 됩니다. $u$의 두 성분이 같아서 $s$와 $\langle u, \cdot \rangle$가 같기 때문입니다. 첫째 성분의 비율은 $0.25$, $0.4375$, $0.390625$, $0.40234375$로 $2/5$에 다가갑니다. 나머지 고윳값이 $-1$이므로 $2/5$와의 차는 매번 $-1/4$배가 됩니다.
:::

:::example[왼쪽 페론 벡터와 직교하는 출발점]
같은 $A$에서 $x = (1, -1)$이면 $\langle u, x \rangle = 0$입니다. $Ax = -x$이므로 $A^kx / 4^k = (-1/4)^kx$는 영벡터로 수렴하고, 이것은 (3)의 (i)과 맞습니다. $x \ge 0$이 아니므로 (ii)는 쓸 수 없고, 실제로 $s(A^kx) = 0$이어서 비율을 만들 수 없습니다.
:::

:::counterexample[박자가 사라지지 않는 행렬]
$J = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$은 기약 비음행렬이고 페론 근은 $1$이지만 원시가 아닙니다. $J^k$은 $J$와 $I_2$를 번갈아 가지므로 수렴하지 않고, $x = (1, 0)$에서 출발한 성분의 비율도 $(0, 1)$과 $(1, 0)$을 오갑니다. (나)도 깨집니다. $-1 \ne 1$인 고윳값 $-1$의 절댓값이 $1$입니다.
:::

## 확인 질문

:::check[$1 \times 1$ 행렬 $\begin{pmatrix} a \end{pmatrix}$($a > 0$)에서 이 정리는 무엇을 말하는가?]
$r = a$이고 $(r^{-1}A)^k = I_1$입니다. $P$의 하나뿐인 성분은 $v_1u_1/(u_1v_1) = 1$이므로 (2)는 $I_1$이 $I_1$로 수렴한다는 말입니다. $r$이 아닌 고윳값이 없으므로 (나)도 성립하고, (가)는 $A > O$에서 나옵니다.
:::

:::check[원시 비음행렬 $A$에서 $x \ge 0$, $x \ne 0$일 때 $(A^kx)_i$는 언제 한없이 커지고 언제 $0$으로 가는가?]
(3)의 (i)에 의해 $(A^kx)_i$를 $r^k$으로 나눈 수가 양수로 수렴합니다. 그래서 $r > 1$이면 모든 성분이 한없이 커지고, $r < 1$이면 모든 성분이 $0$으로 수렴하며, $r = 1$이면 각 성분이 양수로 수렴합니다. 어느 경우인지는 $x$에 달려 있지 않습니다.
:::
