---
written_by: Claude
status: reviewed
sources:
  - ref: grinberg-introduction-to-algebraic-combinatorics
    loc: "부록 A.3.4, Exercise A.3.4.12 (a) (p.556) — 문제 'q-이항 반전과 생성하는 부분집합'의 2와 발상이 겹친다(공간을 생성하는 벡터의 열의 개수를 묻는다)"
added: 2026-12-29
---

:::exercise[일곱 개에서 둘을 고르는 q-이항계수]
1. $\genfrac{[}{]}{0pt}{}{7}{2}$를 다항식으로 구하라.
2. $\{1, 2, \dots, 7\}$에서 원소를 둘 고른 부분집합 가운데 원소의 합이 $8$인 것의 개수를 1의 다항식의 계수로 구하고, 직접 적어 확인하라.
3. 원소가 $2$개인 체 위의 $7$차원 벡터공간의 $2$차원 부분공간은 몇 개인가?
:::

:::solution
**1.** [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{7}{2}(1 - q)(1 - q^2) \\
&\quad = (1 - q^6)(1 - q^7)
\end{aligned}
$$
이다. $1 - q^6 = (1 - q^2)(1 + q^2 + q^4)$이고 $1 - q^7 = (1 - q)(1 + q + \cdots + q^6)$이다. $\mathbb{Z}[q]$는 [[integral-domain|정역]]이므로 $(1 - q)(1 - q^2)$을 지울 수 있고
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{7}{2} \\
&= (1 + q^2 + q^4) \\
&\quad \cdot (1 + q + \cdots + q^6) \\
&= 1 + q + 2q^2 + 2q^3 + 3q^4 \\
&\quad + 3q^5 + 3q^6 + 2q^7 \\
&\quad + 2q^8 + q^9 + q^{10}
\end{aligned}
$$
이다. 계수의 합은 $21$이고 $C(7, 2)$와 같다.

**2.** [[q-binomials-and-inversions|q-이항계수와 역전]]의 (3)에 의해 원소의 합이 $s$인 것의 개수는 $q^3 \genfrac{[}{]}{0pt}{}{7}{2}$의 $s$차 계수이다. $s = 8$이면 $\genfrac{[}{]}{0pt}{}{7}{2}$의 $5$차 계수 $3$이다. 실제로 $\{1, 7\}$, $\{2, 6\}$, $\{3, 5\}$이다.

**3.** [[number-of-subspaces-over-finite-field|유한체 위 벡터공간의 부분공간의 개수]]의 (2)에 의해 $\genfrac{[}{]}{0pt}{}{7}{2}_{2}$개이다. 1의 인수분해한 꼴에 $2$를 넣으면 $(1 + 4 + 16)(1 + 2 + \cdots + 64) = 21 \cdot 127 = 2667$이다.
:::

:::exercise[$-1$에서의 값과 합의 홀짝]
1. $n$은 $0$ 이상인 정수, $k$는 정수이고 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 값이라 하자. $\mathbb{Z}$에서 다음을 증명하라.
   - (가) $n$이 짝수이고 $k$가 홀수이면 $\genfrac{[}{]}{0pt}{}{n}{k}_{-1} = 0$이다.
   - (나) 그 밖의 경우에는 $\genfrac{[}{]}{0pt}{}{n}{k}_{-1} = C\bigl(\lfloor \tfrac{n}{2} \rfloor, \lfloor \tfrac{k}{2} \rfloor\bigr)$이다.
2. $\{1, 2, \dots, 8\}$의 원소가 $4$개인 부분집합 가운데 원소의 합이 짝수인 것과 홀수인 것은 각각 몇 개인가?
:::

:::solution
**1.** (가)와 (나)가 말하는 값을 $f(n, k)$라 하고 [[q-pascal-identities|q-파스칼 등식]]의 (2)를 $S = \mathbb{Z}$, $Q = -1$에 쓴다. 그 진술의 두 조건을 확인하면 된다.

첫째 조건. $f(0, 0) = C(0, 0) = 1$이다. $k \ne 0$이면, $k$가 홀수일 때 $f(0, k) = 0$이고 $k$가 짝수일 때 $f(0, k) = C(0, \frac{k}{2}) = 0$이다.

둘째 조건. $k < 0$이면 $\lfloor \frac{k}{2} \rfloor < 0$이므로 $f(n + 1, k) = 0$이다. $k \ge 0$이면 $f(n + 1, k) = (-1)^k f(n, k) + f(n, k - 1)$임을 홀짝에 따라 확인한다. $m, j \ge 0$은 정수이고, [[binomial-coefficient|이항계수]]의 파스칼 규칙과 $C(m, -1) = 0$을 쓴다.

- $n = 2m$, $k = 2j$: 왼쪽은 $C(m, j)$, 오른쪽은 $C(m, j) + 0$이다.
- $n = 2m$, $k = 2j + 1$: 왼쪽은 $C(m, j)$, 오른쪽은 $-0 + C(m, j)$이다.
- $n = 2m + 1$, $k = 2j$: 왼쪽은 $C(m + 1, j)$, 오른쪽은 $C(m, j) + C(m, j - 1)$이다.
- $n = 2m + 1$, $k = 2j + 1$: 왼쪽은 $0$, 오른쪽은 $-C(m, j) + C(m, j)$이다.

모두 같으므로 $f(n, k) = \genfrac{[}{]}{0pt}{}{n}{k}_{-1}$이다.

**2.** 짝수인 것을 $x$개, 홀수인 것을 $y$개라 하자. [[q-binomials-and-inversions|q-이항계수와 역전]]의 (3)은 $\mathbb{Z}[q]$의 등식이므로 [[q-binomial-coefficient|q-이항계수]]의 (1)의 (ii)에 의해 $q$에 $-1$과 $1$을 넣을 수 있다. $n = 8$, $k = 4$이면 $k(k + 1)/2 = 10$이 짝수이므로
$$
\begin{aligned}
x - y &= \genfrac{[}{]}{0pt}{}{8}{4}_{-1} = C(4, 2) = 6, \\
x + y &= C(8, 4) = 70
\end{aligned}
$$
이다. 둘째 줄은 q-파스칼 등식의 (3)이다. 따라서 $x = 38$, $y = 32$이다.
:::

:::exercise[포개진 두 부분공간]
$F$가 유한체이고 $V$가 $F$ 위의 $n$차원 벡터공간이라 하자.

1. $S$가 단위원을 갖는 가환환이고 $Q \in S$이며 $0 \le j \le k \le n$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\genfrac{[}{]}{0pt}{}{n}{k}_{Q} \genfrac{[}{]}{0pt}{}{k}{j}_{Q} \\
   &\quad = \genfrac{[}{]}{0pt}{}{n}{j}_{Q} \genfrac{[}{]}{0pt}{}{n-j}{k-j}_{Q}
   \end{aligned}
   $$
2. $0 \le j \le k \le n$일 때, $V$의 부분공간 $U$, $W$로서 $U \subseteq W$이고 차원이 각각 $j$, $k$인 순서쌍 $(U, W)$의 개수를 구하라.
3. $n \ge 1$이고 $H$가 $V$의 $n - 1$차원 부분공간이며 $1 \le k \le n$이라 하자. $H$에 포함되지 않는 $V$의 $k$차원 부분공간은 $|F|^{n-k} \genfrac{[}{]}{0pt}{}{n-1}{k-1}_{\lvert F\rvert}$개임을 보여라.
:::

:::solution
**1.** 먼저 $S = \mathbb{Z}[q]$, $Q = q$에서 보인다. [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (1)의 (i)을 두 번씩 쓰면
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n}{k} \genfrac{[}{]}{0pt}{}{k}{j}\,(q; q)_j (q; q)_{k-j} (q; q)_{n-k} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{k}\,(q; q)_k (q; q)_{n-k} \\
&\quad = (q; q)_n
\end{aligned}
$$
이고
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n}{j} \genfrac{[}{]}{0pt}{}{n-j}{k-j}\,(q; q)_j (q; q)_{k-j} (q; q)_{n-k} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{j}\,(q; q)_j (q; q)_{n-j} \\
&\quad = (q; q)_n
\end{aligned}
$$
이다. $(q; q)_j (q; q)_{k-j} (q; q)_{n-k}$는 상수항이 $1$이어서 $0$이 아니고 $\mathbb{Z}[q]$는 [[integral-domain|정역]]이므로 지울 수 있다. [[q-binomial-coefficient|q-이항계수]]의 (1)의 (ii)에 의해 이 등식은 아무 $S$와 $Q$에서도 성립한다.

**2.** $W$를 먼저 고른다. [[number-of-subspaces-over-finite-field|유한체 위 벡터공간의 부분공간의 개수]]의 (2)에 의해 $W$는 $\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}$개이고, $W$마다 $W$의 $j$차원 부분공간 $U$는 $\genfrac{[}{]}{0pt}{}{k}{j}_{\lvert F\rvert}$개이다. 따라서 순서쌍은
$$
\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert} \genfrac{[}{]}{0pt}{}{k}{j}_{\lvert F\rvert}
$$
개이다. 1에 의해 이 수는 $\genfrac{[}{]}{0pt}{}{n}{j}_{\lvert F\rvert} \genfrac{[}{]}{0pt}{}{n-j}{k-j}_{\lvert F\rvert}$이기도 하다.

**3.** $H$에 포함되는 $V$의 $k$차원 부분공간은 $H$의 $k$차원 부분공간이므로 $\genfrac{[}{]}{0pt}{}{n-1}{k}_{\lvert F\rvert}$개이다. 구하는 개수는
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert} - \genfrac{[}{]}{0pt}{}{n-1}{k}_{\lvert F\rvert} \\
&\quad = |F|^{n-k} \genfrac{[}{]}{0pt}{}{n-1}{k-1}_{\lvert F\rvert}
\end{aligned}
$$
이다. 등호는 [[q-pascal-identities|q-파스칼 등식]]의 (1)의 (i)에서 $n + 1$ 자리에 $n$을 넣고 $q$에 $|F|$를 넣은 것이다. $1 \le k \le n$이므로 지수 $n - k$는 $0$ 이상이다.
:::

:::exercise[차수가 낮은 다항식을 지우는 교대합]
$S$가 단위원을 갖는 가환환, $Q$가 $S$의 가역원이고 $n \ge 1$인 정수라 하자.

1. $p \in S[X]$의 차수가 $n$보다 작으면($p = 0$이어도 된다) 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\sum_{k=0}^{n} (-1)^k Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, p(Q^{-k}) \\
   &\quad = 0
   \end{aligned}
   $$
2. 차수가 $n$인 다항식에서는 1의 결론이 성립하지 않을 수 있음을 $S = \mathbb{Q}$, $Q = 2$, $n = 2$, $p = X^2$으로 보여라.
:::

:::solution
**1.** $p = \sum_{j=0}^{n-1} c_j X^j$이라 하면 왼쪽은 $c_j$에
$$
u_j = \sum_{k=0}^{n} (-1)^k Q^{k(k-1)/2} \genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, (Q^{-j})^k
$$
을 곱해 $j$에 걸쳐 더한 것이다. $(Q^{-k})^j = (Q^{-j})^k$이기 때문이다. [[q-binomial-theorem|q-이항정리]]의 (2)의 둘째 등식을 $x = Q^{-j}$에 쓰면
$$
\begin{aligned}
u_j &= (Q^{-j}; Q)_n \\
&= (1 - Q^{-j})(1 - Q^{1-j}) \\
&\quad \cdots (1 - Q^{n-1-j})
\end{aligned}
$$
이다. $0 \le j \le n - 1$이므로 인수 가운데 $1 - Q^{j-j} = 0$이 있고 $u_j = 0$이다. 따라서 합은 $0$이다.

**2.** $\genfrac{[}{]}{0pt}{}{2}{1}_{2} = 1 + 2 = 3$이므로 $k = 0, 1, 2$인 항은 차례로
$$
1, \quad -3 \cdot \frac{1}{4}, \quad 2 \cdot \frac{1}{16}
$$
이고 합은 $1 - \frac34 + \frac18 = \frac38 \ne 0$이다. 1의 증명에서 $j = n$이면 곱 $(Q^{-n}; Q)_n$의 인수가 $1 - Q^{-n}, \dots, 1 - Q^{-1}$이어서 $0$인 인수가 없을 수 있다. 여기서는 $(1 - \frac14)(1 - \frac12) = \frac38$이다.
:::

:::exercise[q-이항 반전과 생성하는 부분집합]
1. $S$가 단위원을 갖는 가환환이고 $Q \in S$라 하자. $0$ 이상인 정수 $n$마다 $a_n, b_n \in S$가 정해져 있고 모든 $n$에서 $a_n = \sum_{k=0}^{n} \genfrac{[}{]}{0pt}{}{n}{k}_{Q}\, b_k$라 하자. 모든 $n$에서 다음이 성립함을 보여라. 문제 '포개진 두 부분공간'의 1을 써도 된다.
   $$
   \begin{aligned}
   &b_n = \\
   &\quad \sum_{i=0}^{n} (-1)^i Q^{i(i-1)/2} \genfrac{[}{]}{0pt}{}{n}{i}_{Q}\, a_{n-i}
   \end{aligned}
   $$
2. $F$가 유한체이고 $V$가 $F$ 위의 $n$차원 벡터공간이라 하자. $\operatorname{span}_F(A) = V$인 부분집합 $A \subseteq V$의 개수를 q-이항계수의 값으로 나타내고, $|F| = 2$일 때 $n = 2$와 $n = 3$에서의 값을 구하라.
:::

:::solution
**1.** 오른쪽에 $a_{n-i} = \sum_{j=0}^{n-i} \genfrac{[}{]}{0pt}{}{n-i}{j}_{Q}\, b_j$를 넣고 $b_j$의 계수를 모은다. $0 \le j \le n$이면 $b_j$의 계수는
$$
\sum_{i=0}^{n-j} (-1)^i Q^{i(i-1)/2} \genfrac{[}{]}{0pt}{}{n}{n-i}_{Q} \genfrac{[}{]}{0pt}{}{n-i}{j}_{Q}
$$
이다. [[q-binomial-coefficient|q-이항계수]]의 (3)으로 $\genfrac{[}{]}{0pt}{}{n}{i}_{Q}$를 $\genfrac{[}{]}{0pt}{}{n}{n-i}_{Q}$로 썼다. 문제 '포개진 두 부분공간'의 1을 $k = n - i$로 쓰면
$$
\begin{aligned}
&\genfrac{[}{]}{0pt}{}{n}{n-i}_{Q} \genfrac{[}{]}{0pt}{}{n-i}{j}_{Q} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{j}_{Q} \genfrac{[}{]}{0pt}{}{n-j}{n-i-j}_{Q} \\
&\quad = \genfrac{[}{]}{0pt}{}{n}{j}_{Q} \genfrac{[}{]}{0pt}{}{n-j}{i}_{Q}
\end{aligned}
$$
이다. 마지막 등호는 다시 (3)이다. 그러므로 $b_j$의 계수는
$$
\genfrac{[}{]}{0pt}{}{n}{j}_{Q} \sum_{i=0}^{n-j} (-1)^i Q^{i(i-1)/2} \genfrac{[}{]}{0pt}{}{n-j}{i}_{Q}
$$
이고, [[q-binomial-theorem|q-이항정리]]의 (3)에 의해 $j < n$이면 $0$, $j = n$이면 $1$이다. 따라서 오른쪽은 $b_n$이다.

**2.** 차원이 $m$인 $F$ 위의 벡터공간에서 전체를 생성하는 부분집합의 개수를 $t_m$이라 하자. 차원이 같은 두 공간 사이에는 동형사상이 있고 그것이 생성을 지키므로 이 수는 $m$만으로 정해진다. $V$의 부분집합은 모두 $2^{|F|^n}$개이다. 부분집합 $A$마다 $W = \operatorname{span}_F(A)$가 하나 정해지고, $W$를 고정하면 $\operatorname{span}_F(A) = W$인 $A$는 $W$를 생성하는 $W$의 부분집합이므로 $t_{\dim W}$개이다. [[number-of-subspaces-over-finite-field|유한체 위 벡터공간의 부분공간의 개수]]의 (2)에 의해 모든 $n \ge 0$에서
$$
2^{|F|^n} = \sum_{k=0}^{n} \genfrac{[}{]}{0pt}{}{n}{k}_{\lvert F\rvert}\, t_k
$$
이다. 1을 $S = \mathbb{Z}$, $Q = |F|$에 쓰면 구하는 개수는
$$
t_n = \sum_{i=0}^{n} (-1)^i |F|^{i(i-1)/2} \genfrac{[}{]}{0pt}{}{n}{i}_{\lvert F\rvert}\, 2^{|F|^{n-i}}
$$
이다.

$|F| = 2$라 하자. $n = 2$이면 $\genfrac{[}{]}{0pt}{}{2}{1}_{2} = 3$이므로
$$
\begin{aligned}
t_2 &= 2^4 - 3 \cdot 2^2 + 2 \cdot 2^1 \\
&= 16 - 12 + 4 = 8
\end{aligned}
$$
이다. 영벡터가 아닌 세 벡터 가운데 둘 이상을 고르는 방법 $4$가지에 영벡터를 넣거나 빼는 $2$가지를 곱한 것과 같다. $n = 3$이면 $\genfrac{[}{]}{0pt}{}{3}{1}_{2} = \genfrac{[}{]}{0pt}{}{3}{2}_{2} = 7$이므로
$$
\begin{aligned}
t_3 &= 2^8 - 7 \cdot 2^4 + 2 \cdot 7 \cdot 2^2 - 2^3 \cdot 2^1 \\
&= 256 - 112 + 56 - 16 = 184
\end{aligned}
$$
이다.
:::

:::exercise[가운데 두 q-이항계수의 차]
$m \ge 0$인 정수라 하자.

1. $\genfrac{[}{]}{0pt}{}{2m}{m} - \genfrac{[}{]}{0pt}{}{2m}{m-1} = q^m C_m$인 다항식 $C_m \in \mathbb{Z}[q]$가 하나 있고 $(1 - q^{m+1})\,C_m = (1 - q) \genfrac{[}{]}{0pt}{}{2m}{m}$임을 보여라.
2. $C_2$와 $C_3$을 구하라.
3. $\mathbb{Z}[[{q}]]$에서 $\lim_{m \to \infty} C_m$을 구하고, 극한의 $n$차 계수($n \ge 1$)가 어떤 분할의 개수인지 말하라.
:::

:::solution
**1.** 왼쪽의 차를 $D$라 하자. [[q-binomial-product-formula|q-이항계수의 곱셈 공식]]의 (2)의 (i)을 $n = 2m$, $k = m$에 쓰면 $(1 - q^{m+1}) \genfrac{[}{]}{0pt}{}{2m}{m-1} = (1 - q^m) \genfrac{[}{]}{0pt}{}{2m}{m}$이므로
$$
\begin{aligned}
(1 - q^{m+1}) D &= (q^m - q^{m+1}) \genfrac{[}{]}{0pt}{}{2m}{m} \\
&= q^m (1 - q) \genfrac{[}{]}{0pt}{}{2m}{m}
\end{aligned}
$$
이다. $\mathbb{Z}[[{q}]]$에서 $1 - q^{m+1}$은 가역이므로 $D$는 $q^m$에 멱급수를 곱한 것이고, $m$차보다 낮은 계수가 모두 $0$이다. $D$는 다항식이므로 $D = q^m C_m$인 $C_m \in \mathbb{Z}[q]$가 있고, $q^m$을 곱하는 일은 계수를 $m$자리 옮기는 것이므로 하나뿐이다. 위의 등식에서 $q^m$을 떼면 둘째 등식이다. $m = 0$이면 $D = 1 - 0 = 1$이고 $C_0 = 1$이다.

**2.** [[q-pascal-identities|q-파스칼 등식]]의 (4)와 [[q-binomial-coefficient|q-이항계수]]의 (2), (3)에 의해
$$
\begin{aligned}
q^2 C_2 &= (1 + q + 2q^2 + q^3 + q^4) \\
&\quad - (1 + q + q^2 + q^3) \\
&= q^2 + q^4
\end{aligned}
$$
이므로 $C_2 = 1 + q^2$이다. $m = 3$이면 1의 둘째 등식에 $(1 - q)(1 - q^2)(1 - q^3)$을 곱하고 곱셈 공식의 (1)의 (ii)를 써서
$$
\begin{aligned}
&(1 - q^4)\,C_3\,(1 - q)(1 - q^2)(1 - q^3) \\
&\quad = (1 - q)(1 - q^4)(1 - q^5)(1 - q^6)
\end{aligned}
$$
을 얻는다. [[integral-domain|정역]] $\mathbb{Z}[q]$에서 $(1 - q)(1 - q^4)(1 - q^3)$을 지우면
$$
\begin{aligned}
(1 - q^2)\,C_3 &= (1 - q^5)(1 + q^3) \\
&= 1 + q^3 - q^5 - q^8
\end{aligned}
$$
이고, $C_3 = 1 + q^2 + q^3 + q^4 + q^6$이 이 등식을 만족한다. $1 - q^2 \ne 0$이므로 이런 다항식은 하나뿐이다.

**3.** 1에 의해 $\mathbb{Z}[[{q}]]$에서 $C_m = (1 - q^{m+1})^{-1} (1 - q) \genfrac{[}{]}{0pt}{}{2m}{m}_{q}$이다. $\lim_{m \to \infty} (1 - q^{m+1}) = 1$이므로 [[coefficientwise-limit|형식적 멱급수의 계수별 극한]]의 (5)에 의해 역원도 $1$로 간다. [[limits-of-q-binomial-coefficients|q-이항계수의 계수별 극한]]의 (3)과 계수별 극한의 (4)에 의해
$$
\lim_{m \to \infty} C_m = \frac{1 - q}{(q; q)_{\infty}}
$$
이다. [[partition-generating-function|분할의 개수와 생성함수]]의 (2)에 의해 $n \ge 1$이면 $n$차 계수는 $\operatorname{pt}(n) - \operatorname{pt}(n - 1)$이고, [[elementary-bounds-for-partition-numbers|분할의 개수의 초등적인 어림]]의 (1)에 의해 이것은 $1$인 항이 없는 $n$의 분할의 개수이다.
:::
