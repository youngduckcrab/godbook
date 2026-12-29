---
written_by: Claude
status: reviewed
sources:
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "5장 연습문제 7, p.285 — 문제 '멱등행렬의 대각합'은 상이 자유 가군인 경우를 다루고, 2 × 2 정수 행렬에서 대각합과 행렬식으로 멱등행렬을 가려내는 부분이 이 연습문제의 1, 2와 겹친다"
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "5장 연습문제 16의 1, 4, p.288 — 문제 '자유 가군이 아닌 두 아이디얼의 직합'의 3에서 쓰는 P ⊕ Q ≅ (P ∩ Q) ⊕ (P + Q) 는 이 연습문제의 1이 (𝔞 : 𝔟) + (𝔟 : 𝔞) 가 1 을 품을 때 보이는 동형에서 두 아이디얼의 합이 환 전체인 경우이다"
  - ref: lombardi-quitte-constructive-commutative-algebra
    loc: "12장 6절, Theorem 6.3의 증명, p.709 — 문제 '자유 가군이 아닌 두 아이디얼의 직합'에서 합이 전체인 두 아이디얼의 합 준동형을 갈라 쓰는 발상이 같다"
added: 2026-12-29
---

:::exercise[멱등행렬의 대각합]
$R$가 단위원을 갖는 가환환일 때 $A \in M_{n \times n}(R)$의 대각성분의 합을 $\operatorname{tr} A \in R$로 쓴다.

1. $A \in M_{m \times n}(R)$, $B \in M_{n \times m}(R)$이면 $\operatorname{tr}(AB) = \operatorname{tr}(BA)$임을 보여라.
2. $E \in M_{n \times n}(R)$가 멱등행렬이고 $r \ge 1$인 정수 $r$에서 $\operatorname{Ran} T_E \cong R^r$이면 $\operatorname{tr} E = r \cdot 1$임을 보여라.
3. $E \in M_{2 \times 2}(\mathbb{Z})$가 멱등행렬인 것은 정확히 $E = O$이거나, $E = I_2$이거나, $\operatorname{tr} E = 1$이고 $\det E = 0$일 때임을 보여라.
4. $E$가 멱등행렬이고 $\operatorname{tr} E = r \cdot 1$이라고 해서 $\operatorname{Ran} T_E$가 자유 가군인 것은 아님을 $R = \mathbb{Z}_6$에서 보여라.
:::

:::solution
**1.** $A = (a_{ij})$, $B = (b_{ji})$로 쓰면 두 쪽은 모두 $\sum_{i=1}^{m} \sum_{j=1}^{n} a_{ij} b_{ji}$이다.

**2.** 단위행렬 $I_r$는 멱등행렬이고 $\operatorname{Ran} T_{I_r} = R^r$이다. [[projective-modules-and-idempotent-matrices|사영 가군과 멱등행렬]]의 (5)에 의해 $BA = E$이고 $AB = I_r$인 $A \in M_{r \times n}(R)$, $B \in M_{n \times r}(R)$가 있다. 1에 의해 $\operatorname{tr} E = \operatorname{tr}(BA) = \operatorname{tr}(AB) = \operatorname{tr} I_r = r \cdot 1$이다.

**3.** $E = \begin{pmatrix} a & b \\ c & d \end{pmatrix}$이면 직접 곱해
$$
E^2 = (a + d)E - (ad - bc)I_2
$$
를 얻는다. 따라서 $\operatorname{tr} E = 1$이고 $\det E = 0$이면 $E^2 = E$이다. $O$와 $I_2$도 멱등행렬이다.

거꾸로 $E$가 멱등행렬이라 하자. $\operatorname{Ran} T_E$는 $\mathbb{Z}^2$의 부분가군이므로 [[projective-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 사영 가군]]의 (2)의 (i)에 의해 길이가 $r \le 2$인 기저가 있다.

- $r = 0$이면 $\operatorname{Ran} T_E = \{0\}$이고 $E = O$이다.
- $r = 1$이면 2에 의해 $\operatorname{tr} E = 1$이다. 위의 식은 $E = E - (\det E)I_2$가 되므로 $\det E = 0$이다.
- $r = 2$이면 2에 의해 $\operatorname{tr} E = 2$이다. 사영 가군과 멱등행렬의 (3)의 (i)에 의해 $I_2 - E$도 멱등행렬이고 그 대각합은 $0$이다. $\operatorname{Ran} T_{I_2 - E}$의 기저의 길이가 $1$이나 $2$이면 2에 의해 대각합이 $1$이나 $2$여야 하므로, 길이는 $0$이고 $I_2 - E = O$이다.

**4.** $1 \times 1$ 행렬 $E = ([4])$는 $[4][4] = [16] = [4]$이므로 멱등행렬이고 $\operatorname{tr} E = [4] = 4 \cdot [1]$이다. $\operatorname{Ran} T_E = \{[0], [2], [4]\}$의 원소는 $3$개이다. 길이 $n$인 기저가 있는 $\mathbb{Z}_6$-가군의 원소는 $6^n$개이므로 이것은 자유 가군이 아니다.
:::

:::exercise[법 n의 정수에서 사영 가군인 아이디얼]
$n \ge 2$이고 $d$가 $n$의 양의 약수이며 $e = n/d$라 하자. 환 $\mathbb{Z}_n$의 아이디얼 $I = d\mathbb{Z}_n = \{[dx] : x \in \mathbb{Z}\}$를 $\mathbb{Z}_n$-가군으로 본다.

1. 다음 넷이 서로 같음을 보여라.
   - (가) $\gcd(d, e) = 1$이다.
   - (나) $\mathbb{Z}_n$이 $I$와 $N$의 내부 직합인 아이디얼 $N$이 있다.
   - (다) $I$는 사영 가군이다.
   - (라) $I$는 바에르 조건을 만족한다.
2. $n = 12$일 때 $I$가 사영 가군인 $d$를 모두 구하여라.
:::

:::solution
**1.** (가)에서 (나): $N = e\mathbb{Z}_n$으로 두자. [[bezout-identity|베주 항등식]]에 의해 $du + ev = 1$인 정수 $u$, $v$가 있으므로 $[1] \in I + N$이고 $I + N = \mathbb{Z}_n$이다. $[x] \in I \cap N$이면 $d$와 $e$가 모두 $n$을 나누므로 $x$는 $d$와 $e$의 배수이고, $x = xdu + xev$의 두 항이 모두 $de = n$의 배수이므로 $[x] = [0]$이다. [[internal-direct-sum-of-submodules|부분가군의 내부 직합]]의 (3)에 의해 $\mathbb{Z}_n$은 $I$와 $N$의 내부 직합이다.

(나)에서 (다): $\mathbb{Z}_n$-가군 $\mathbb{Z}_n$은 [[finitely-generated-projective-module|유한생성 사영 가군]]의 (3)에 의해 사영 가군이므로, 같은 항목의 (4)의 (ii)에 의해 $I$도 사영 가군이다.

(나)에서 (라): $\mathbb{Z}_n$은 [[baer-condition|바에르 조건과 준동형의 확장]]의 (8)의 (iii)에 의해 바에르 조건을 만족하고, 내부 직합이므로 $\mathbb{Z}_n \cong I \oplus N$이다. 같은 항목의 (6)에 의해 $I$도 바에르 조건을 만족한다.

(다)에서 (가): $\rho([x]) = [dx]$인 $\rho : \mathbb{Z}_n \to I$는 전사이다. 유한생성 사영 가군의 (1)의 (ii)에 의해 $\rho \circ s = i_I$인 준동형 $s : I \to \mathbb{Z}_n$이 있다. $s([d]) = [z]$라 하자. $e[d] = [n] = [0]$이므로 $[ez] = [0]$이고, $n = de$가 $ez$를 나누므로 $z = dw$인 정수 $w$가 있다. $\rho(s([d])) = [d]$에서
$$
d^2 w \equiv d \pmod{n}
$$
이고, $n = de$이므로 양변을 $d$로 나누면 $dw \equiv 1 \pmod{e}$이다. 따라서 $\gcd(d, e) = 1$이다.

(라)에서 (가): $i_I : I \to I$의 $\mathbb{Z}_n$으로의 확장 $g : \mathbb{Z}_n \to I$가 있다. $g([1]) \in I$이므로 $g([1]) = [dw]$인 정수 $w$가 있고, $[d] = g([d]) = d\,g([1]) = [d^2w]$이다. 앞과 같은 합동식이므로 $\gcd(d, e) = 1$이다.

**2.** 약수 $d = 1, 2, 3, 4, 6, 12$에서 $e = 12, 6, 4, 3, 2, 1$이고 $\gcd(d, e) = 1, 2, 1, 1, 2, 1$이다. 따라서 $d = 1, 3, 4, 12$이다. $d = 12$이면 $I$는 영가군이다.
:::

:::exercise[ℤ₄ 위에서 사영 가군이 되지 않는 핵]
$R = \mathbb{Z}_4$이고 $M = \{[0], [2]\}$를 $R$의 부분가군이라 하자.

1. $R$ 위의 사영 가군은 원소의 개수가 $4$의 거듭제곱 $4^d$($d \ge 0$)임을 보여라. 따라서 $M$은 사영 가군이 아니다.
2. $n \ge 1$이고 $\pi : R^n \to M$이 전사 준동형이며 $K = \operatorname{Ker} \pi$이면 $K \oplus R \cong M \oplus R^n$이고 $K$는 사영 가군이 아님을 보여라.
3. $k \ge 0$이고 $P_0, \dots, P_k$가 사영 $R$-가군인 완전열
   $$
   \begin{aligned}
   0 &\to P_k \to \cdots \to P_1 \\
   &\to P_0 \to M \to 0
   \end{aligned}
   $$
   이 없음을 보여라.
:::

:::solution
**1.** $4 = 2^2$이므로 [[local-ring|국소환과 소 아이디얼에서의 분수환]]의 (7)의 (iii)에 의해 $R$는 국소환이다. $P$가 사영 $R$-가군이면 [[projective-modules-over-special-rings|국소환과 주 아이디얼 정역 위의 사영 가군]]의 (1)의 (i)에 의해 $P \cong R^d$인 $d \ge 0$이 있고 $|P| = 4^d$이다. $|M| = 2$는 $4$의 거듭제곱이 아니다.

**2.** $[x]$를 $[2x]$로 보내는 $R \to M$은 전사이고 핵이 $\{[0], [2]\} = M$이므로 $0 \to M \to R \to M \to 0$은 짧은 완전열이다. 이것과 $0 \to K \to R^n \to M \to 0$에 [[schanuel-lemma|샤누엘 보조정리]]의 (2)를 쓰면 $K \oplus R \cong M \oplus R^n$이다. $K$가 사영 가군이면 [[finitely-generated-projective-module|유한생성 사영 가군]]의 (4)의 (i)에 의해 $K \oplus R$도 사영 가군이고, 이것과 동형인 $M \oplus R^n$도 사영 가군이다. 다시 같은 (4)의 (i)에 의해 $M$이 사영 가군이 되어 1과 어긋난다.

**3.** 그런 완전열이 있다고 하자. $K_0 = \operatorname{Ker}(P_0 \to M)$이고, $1 \le i \le k$이면 $K_i$를 $P_i$에서 나가는 준동형의 핵이라 하자. 왼쪽 끝에서 완전하므로 $K_k = \{0\}$이다. 완전성에서 $P_0$의 상은 $M$이고 $i \ge 1$이면 $P_i$의 상은 $K_{i-1}$이므로, [[first-isomorphism-theorem-for-modules|가군의 제1 동형 정리]]의 (2)와 [[lagrange-theorem|라그랑주 정리]]의 (1)에 의해
$$
\begin{aligned}
|P_0| &= |M| \cdot |K_0|, \\
|P_i| &= |K_{i-1}| \cdot |K_i| \quad (1 \le i \le k)
\end{aligned}
$$
이다. 1에 의해 모든 $|P_i|$는 $4$의 거듭제곱, 곧 $2$의 짝수 번 거듭제곱이다. $|M| = 2$이므로 $|K_0|$은 $2$의 홀수 번 거듭제곱이고, 차례로 $|K_1|, \dots, |K_k|$도 모두 $2$의 홀수 번 거듭제곱이다. 그런데 $|K_k| = 1 = 2^0$이므로 어긋난다.
:::

:::exercise[자유 가군이 아닌 두 아이디얼의 직합]
$D = \mathcal{O}_{-5}$는 [[non-unique-factorization-z-sqrt-minus-5|6 의 두 분해]]의 환이고 $\omega = 1 + \sqrt{-5}$라 하자. $P = 2D + \omega D$, $Q = 3D + \omega D$로 둔다.

1. $\omega P = 2Q$임을 보이고 $D$-가군으로 $P \cong Q$임을 끌어내라.
2. $PQ = \omega D$이고 $P + Q = D$임을 보여라.
3. $P \oplus Q \cong D^2$임을 보여라. 따라서 $P \oplus P \cong D^2$이다.
4. $Q = \{m + n\sqrt{-5} : m, n \in \mathbb{Z},\ m \equiv n \pmod 3\}$임을 보이고, $P$와 $Q$가 자유 가군이 아님을 보여라.
:::

:::solution
**1.** $\omega^2 = -4 + 2\sqrt{-5} = 2\omega - 6$이다. $\omega P$는 $2\omega$와 $\omega^2$으로 생성되고, $\omega^2 = 2\omega - 6$이므로 $2\omega$와 $6$으로도 생성된다. $2Q$는 $6$과 $2\omega$로 생성되므로 $\omega P = 2Q$이다. [[projective-ideals|정역의 사영 아이디얼과 가역 아이디얼]]의 (4)에 의해 $P \cong Q$이다.

**2.** $PQ$는 $6$, $2\omega$, $3\omega$, $\omega^2$으로 생성된다. $6 = \omega(1 - \sqrt{-5})$이므로 넷은 모두 $\omega D$에 속하고, $3\omega - 2\omega = \omega$이므로 $PQ = \omega D$이다. 또 $3 - 2 = 1 \in P + Q$이므로 $P + Q = D$이다.

**3.** $x$를 $(x, -x)$로 보내는 준동형과 $(x, y)$를 $x + y$로 보내는 준동형으로
$$
0 \to P \cap Q \to P \oplus Q \to P + Q \to 0
$$
은 짧은 완전열이다. $x + y = 0$인 $x \in P$, $y \in Q$는 $y = -x$이고 $x \in P \cap Q$인 쌍이기 때문이다. 오른쪽 끝은 2에 의해 $D$이고 $1$ 하나로 된 기저가 있으므로, [[split-exact-sequence|갈라지는 짧은 완전열]]의 (4)와 (1)에 의해 $P \oplus Q \cong (P \cap Q) \oplus D$이다. $P$와 $Q$가 서로소이므로 [[comaximal-ideals|서로소인 아이디얼]]의 (2)에 의해 $P \cap Q = PQ = \omega D$이고, $D$는 정역이므로 $x$를 $\omega x$로 보내는 $D \to \omega D$는 동형사상이다. 따라서 $P \oplus Q \cong D \oplus D$이다. 1에 의해 $P \oplus P \cong P \oplus Q \cong D^2$이다.

**4.** $Q$의 원소는 정수 $a$, $b$, $c$, $d$로
$$
\begin{aligned}
&3(a + b\sqrt{-5}) + \omega(c + d\sqrt{-5}) \\
&\quad = (3a + c - 5d) \\
&\qquad + (3b + c + d)\sqrt{-5}
\end{aligned}
$$
로 쓰이고, 두 계수의 차 $3a - 3b - 6d$는 $3$의 배수이다. 거꾸로 $m = n + 3a$이면 $m + n\sqrt{-5} = 3a + n\omega \in Q$이다.

따라서 $1 \notin Q$이고 $Q \ne D$이다. $Q = cD$라 하자. $c$의 노름은 $3$의 노름 $9$와 $\omega$의 노름 $6$을 나누는 자연수이므로 $1$이나 $3$이다([[norm-and-trace-in-quadratic-field|이차 수체의 노름과 대각합]]의 (2)). 6 의 두 분해의 (2)에 의해 노름이 $3$인 원소는 없으므로 $c$의 노름은 $1$이고, $c$와 그 켤레의 곱이 $1$이므로 $c$는 $D$의 가역원이다. 그러면 $Q = D$가 되어 어긋난다. $Q$는 주 아이디얼이 아니므로 정역의 사영 아이디얼과 가역 아이디얼의 (2)에 의해 자유 가군이 아니다. $P \cong Q$이므로 $P$도 자유 가군이 아니다.

자유 가군이 아닌 두 가군의 직합이 길이 $2$인 기저를 가질 수 있는 것이다. 3에서 $P$와 $Q$가 사영 가군이라는 것도 다시 나온다.
:::

:::exercise[텐서곱에서 단사로 남는 것과 준동형의 확장]
$\mathbb{Z}$-가군만 생각하고 $E = \mathbb{Q}/\mathbb{Z}$라 하자. $\mathbb{Z}$-가군 $L$에 대하여 $L^* = \operatorname{ModHom}_{\mathbb{Z}}(L, E)$로 쓴다. $M$과 $N$이 유한생성 아벨군이고 $M'$이 $M$의 유한생성 부분군이며 $j : M' \to M$이 포함 함수라 하자.

1. $j \otimes i_N : M' \otimes_{\mathbb{Z}} N \to M \otimes_{\mathbb{Z}} N$이 단사인 것은 정확히 모든 준동형 $M \otimes_{\mathbb{Z}} N \to E$와 $j \otimes i_N$의 합성으로 $(M' \otimes_{\mathbb{Z}} N)^*$의 원소가 모두 얻어질 때임을 보여라.
2. $j \otimes i_N$이 단사인 것은 정확히 모든 준동형 $M' \to N^*$이 $M$으로의 확장을 가질 때임을 보여라.
3. $M = \mathbb{Z}$, $M' = 2\mathbb{Z}$이고 $n$이 자연수일 때, $j \otimes i_{\mathbb{Z}_n}$이 단사인 $n$을 2로 가려내라.
:::

:::solution
$T' = M' \otimes_{\mathbb{Z}} N$, $T = M \otimes_{\mathbb{Z}} N$, $J = j \otimes i_N$으로 쓰자. [[tensor-product-of-modules|가군의 텐서곱]]의 (6)에 의해 $T'$과 $T$는 유한생성이다. 1의 조건은 $h$를 $h \circ J$로 보내는 $J^* : T^* \to T'^*$이 전사라는 것이다.

**1.** $J$가 단사라 하자. $0 \to T' \xrightarrow{J} T \to \operatorname{Coker} J \to 0$은 가운데가 유한생성인 짧은 완전열이고, $E$는 [[divisible-module|나눌 수 있는 가군]]의 (2)의 (iii)에 의해 바에르 조건을 만족한다. [[baer-condition|바에르 조건과 준동형의 확장]]의 (5)의 (iii)에 의해 $J^*$는 전사이다.

거꾸로 $J^*$가 전사이고 $t \in \operatorname{Ker} J$라 하자. $t \ne 0$이면 나눌 수 있는 가군의 (4)의 (i)에 의해 $f(t) \ne 0$인 $f \in T'^*$이 있다. $f = h \circ J$인 $h \in T^*$를 잡으면 $f(t) = h(J(t)) = 0$이므로 어긋난다. 따라서 $J$는 단사이다.

**2.** [[tensor-hom-adjunction|텐서곱과 준동형 가군의 수반]]의 (1)에 의해 동형사상 $\Phi : T^* \to \operatorname{ModHom}_{\mathbb{Z}}(M, N^*)$와 $\Phi' : T'^* \to \operatorname{ModHom}_{\mathbb{Z}}(M', N^*)$이 있고, 수반의 (2)에 의해 $\Phi'(h \circ J) = \Phi(h) \circ j$이다. 오른쪽은 $\Phi(h)$의 $M'$으로의 제한이다. 따라서 $J^*$가 전사인 것은 정확히 모든 준동형 $M' \to N^*$이 어떤 준동형 $M \to N^*$의 제한일 때이다. 1과 합치면 된다.

**3.** $\mathbb{Z}_n^*$의 원소 $f$는 $n f([1]) = 0$을 만족하는 $f([1]) \in E$로 정해진다. $nz = 0$인 $z \in E$는 $\frac{k}{n}$($0 \le k \le n - 1$)의 류의 $n$개이고, 모두 $\frac{1}{n}$의 류의 배수이므로 $\mathbb{Z}_n^* \cong \mathbb{Z}_n$이다. 준동형 $2\mathbb{Z} \to \mathbb{Z}_n$은 $2$의 값 $w \in \mathbb{Z}_n$으로 정해지고 $w$는 아무 원소나 된다. $\mathbb{Z}$로의 확장이 있는 것은 정확히 $w = 2v$인 $v \in \mathbb{Z}_n$이 있을 때이다. 모든 $w$에서 그런 $v$가 있는 것은 $2$를 곱하는 사상 $\mathbb{Z}_n \to \mathbb{Z}_n$이 전사인 것이고, $n$이 홀수이면 $2 \cdot \frac{n+1}{2} \equiv 1 \pmod n$이므로 전사이며, $n$이 짝수이면 $[1]$이 상에 속하지 않으므로 전사가 아니다. 따라서 $j \otimes i_{\mathbb{Z}_n}$이 단사인 것은 정확히 $n$이 홀수일 때이다.
:::

:::exercise[정수 연립방정식에 해가 없다는 증거]
$m$, $n$이 자연수이고 $A \in M_{m \times n}(\mathbb{Z})$, $b \in \mathbb{Z}^m$이라 하자.

1. $Ax = b$인 $x \in \mathbb{Z}^n$이 없는 것은 정확히, 유리수의 행 $u = (u_1, \dots, u_m)$으로서 $uA$의 성분은 모두 정수이고 $u_1b_1 + \cdots + u_mb_m$은 정수가 아닌 것이 있을 때임을 보여라.
2. $A = \begin{pmatrix} 2 & 4 \\ 4 & 2 \end{pmatrix}$라 하자. $b = (2, 0)$, $(2, 1)$, $(2, 4)$에서 정수해가 있는지 가리고, 없으면 1의 $u$를 하나 적어라.
:::

:::solution
**1.** $ub = u_1b_1 + \cdots + u_mb_m$으로 쓰자. 그런 $u$가 있고 $Ax = b$인 $x \in \mathbb{Z}^n$이 있다면 $ub = u(Ax) = (uA)x$가 정수가 되어 어긋난다. 따라서 $u$가 있으면 정수해가 없다.

거꾸로 정수해가 없다고 하자. $M = \operatorname{Coker} A$라 하고 $e_j$의 류를 $\bar{e}_j$, $b$의 류를 $\bar{b}$로 쓰자. $b \notin \operatorname{Ran} T_A$이므로 $\bar{b} \ne 0$이다. $M$은 유한생성 아벨군이므로 [[divisible-module|나눌 수 있는 가군]]의 (4)의 (i)에 의해 $f(\bar{b}) \ne 0$인 준동형 $f : M \to \mathbb{Q}/\mathbb{Z}$가 있다. $f(\bar{e}_j) = u_j + \mathbb{Z}$인 유리수 $u_1, \dots, u_m$을 잡자.

[[cokernel-of-a-matrix|행렬의 여핵과 제시]]의 (1)에 의해 모든 $k$에서 $\sum_{j=1}^{m} a_{jk}\bar{e}_j = 0$이다. $f$를 적용하면 $\sum_{j=1}^{m} u_j a_{jk}$는 정수이고, 이것이 $uA$의 $k$번째 성분이다. 또 $f(\bar{b}) = \sum_{j=1}^{m} b_j f(\bar{e}_j) = ub + \mathbb{Z}$이고 이것이 $0$이 아니므로 $ub$는 정수가 아니다.

**2.**

- $b = (2, 0)$: $u = \bigl(\frac{1}{3}, \frac{1}{3}\bigr)$이면 $uA = (2, 2)$이고 $ub = \frac{2}{3}$이다. 정수해가 없다.
- $b = (2, 1)$: $u = \bigl(0, \frac{1}{2}\bigr)$이면 $uA = (2, 1)$이고 $ub = \frac{1}{2}$이다. 정수해가 없다.
- $b = (2, 4)$: $x = (1, 0)$이 정수해이다.

$\det A = -12$이므로 세 경우 모두 유리수의 해는 하나씩 있다. 1의 $u$는 유리수의 해가 있어도 정수의 해가 없다는 것을 곱셈 두 번으로 확인하게 해 준다.
:::
