---
title: 시프서–라우테만 정리
title_en: Sipser–Lautemann Theorem
aliases: [시프서–가치–라우테만 정리, 덮는 보조정리, BPP 와 다항 위계, "BPP in the second level", Sipser–Gács–Lautemann theorem, Lautemann covering lemma]
kind: theorem
field: computer-science
msc: ["68Q15"]
level: undergrad
summary: 동전 단어의 집합이 전체에 가까우면 그것을 몇 번 밀어 놓은 것으로 전체를 덮을 수 있고, 아주 작으면 덮을 수 없다. 이 차이를 써서 "확률이 크다"를 "있다" 하나와 "모든" 하나로 바꾸면, BPP 가 다항 위계의 둘째 단의 두 모임에 모두 포함된다는 것이 나온다. 따라서 P 와 NP 가 같으면 BPP 도 P 와 같다.
requires: [randomized-polynomial-time, error-reduction-for-bpp, polynomial-hierarchy, collapse-of-the-polynomial-hierarchy, class-np, polynomial-time-function, closure-of-polynomial-time-functions, basic-polynomial-time-functions, polynomial-time-list-operations, polynomial-time-binary-arithmetic, time-and-space-of-a-turing-machine, uniform-distribution, properties-of-probability, power-of-a-real-number, order-properties-of-reals]
sources:
  - ref: complexitylib-lean
    loc: "Complexity/Foundations/Combinatorics/Lautemann.lean:22–42 (머리글), 75, 93, 107, 128, 145, 157 (덮는 보조정리), 173 (BitString.mem_iff_exists_forall_exists), 195 (BitString.mem_iff_forall_exists_forall); Complexity/Computability/Complexity/Classes/PH/SipserLautemann.lean:23–60 (머리글), 462 (BPP_subset_SigmaP_two), 471 (BPP_subset_PiP_two), 476 (BPP_subset_SigmaP_two_inter_PiP_two)"
    checked: original
    note: "합의 어림으로 덮는 밀기를 얻고 개수로 덮지 못함을 보인다. 이 항목의 (1)과 같은 증명이고, 출처는 유한군에서 진술한다. (2)의 두 동치는 mem_iff_exists_forall_exists 와 mem_iff_forall_exists_forall 에 해당한다. 되풀이의 횟수는 다르다. 출처는 처음 동전 길이 m 에서 6m + 48 을 절반으로 하는 다수결을 쓰고, 이 항목은 60p 를 쓴다. 밀기의 개수도 다르다. 출처는 다수결의 횟수 12m + 96 만큼 밀고, 이 항목은 줄인 뒤의 동전 단어의 길이만큼 민다. 출처는 둘째 단의 Π 쪽을 여집합으로 얻는다."
  - ref: barak-introduction-tcs
    loc: "lec_17_model_rand.md:517–524, 526–618 (#BPPvsNP)"
    checked: original
    note: "P = NP 이면 BPP = P 라는 꼴로 진술하고, 증명에서 밀기로 덮는지를 있다와 모든의 두 한정 기호로 적는다. 덮는 보조정리의 두 주장은 CLAIM I 과 CLAIM II 이다. 출처는 100m 개의 밀기를 쓰고 이 항목은 m 개를 쓴다. 수용하는 동전 단어가 하나 있는지만 물어서는 안 된다는 설명도 출처에 있다. 확인 질문 'BPP 와 P 가 다르다는 것을 증명하면 무엇이 따라올까요?'는 두 물음 가운데 적어도 하나에서는 널리 믿는 답이 맞다는 523–524 줄의 말과 같은 내용이다."
proof: full
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
동전 단어, $\{0, 1\}^m$, $\mathsf{BPP}$는 [[randomized-polynomial-time|RP 와 BPP]]의 것이고, $\Sigma_2^{\mathrm{p}}$, $\Pi_2^{\mathrm{p}}$, $\mathsf{PH}$는 [[polynomial-hierarchy|다항 위계]], $\mathsf{P}$는 [[polynomial-time-function|다항 시간 함수]], $\mathsf{NP}$는 [[class-np|증명서와 NP]], 수와 입력 알파벳은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 것이다. $0^0 = 1$이다.

**밀기.** $m$이 수이고 $r, u \in \{0, 1\}^m$이라 하자. $r$와 $u$의 $i$번째 글자가 다르면 $i$번째 글자가 $1$이고 같으면 $0$인 길이 $m$인 단어를 $r \oplus u$로 쓴다. $S \subseteq \{0, 1\}^m$일 때 $r \oplus u \in S$인 $r \in \{0, 1\}^m$ 전체의 집합을 $S$를 $u$로 **민 것**이라 한다. 수 $k$와 $u_1, \dots, u_k \in \{0, 1\}^m$에 대하여, 모든 $r \in \{0, 1\}^m$마다 $r \oplus u_i \in S$인 $i \in \{1, \dots, k\}$가 있으면 $S$를 $u_1, \dots, u_k$로 민 것들이 $\{0, 1\}^m$을 **덮는다**고 한다.

다음이 성립한다.

1. (덮는 보조정리) $m$, $k$가 수, $S \subseteq \{0, 1\}^m$이고 $\varepsilon \ge 0$이 실수라 하자.
   - (i) (큰 집합) $\{0, 1\}^m - S$의 원소가 $\varepsilon 2^m$개 이하이고 $2^m \varepsilon^k < 1$이면, $S$를 $u_1, \dots, u_k$로 민 것들이 $\{0, 1\}^m$을 덮는 $u_1, \dots, u_k \in \{0, 1\}^m$이 있다.
   - (ii) (작은 집합) $S$의 원소가 $\varepsilon 2^m$개 이하이고 $k \varepsilon < 1$이면, 어떤 $u_1, \dots, u_k \in \{0, 1\}^m$으로도 $S$를 민 것들은 $\{0, 1\}^m$을 덮지 못한다.
2. (확률을 한정 기호로) $A$가 입력 알파벳, $L \subseteq A^*$이고 $L \in \mathsf{BPP}$라 하자. $\mathsf{P}$에 속하는 $R \subseteq A^* \times \{0, 1\}^*$과 수 $C, d \ge 1$이 있어, $m(n) = 120(Cn^d + C)^2$이라 하면 모든 $x \in A^*$에서 다음이 성립한다. $m = m(|x|)$이고 $r, u_1, \dots, u_m$은 $\{0, 1\}^m$의 원소이다.
   - (i) $x \in L$인 것은 정확히, 어떤 $u_1, \dots, u_m$이 있어 모든 $r$마다 $R(x, r \oplus u_i)$인 $i \in \{1, \dots, m\}$가 있을 때이다.
   - (ii) $x \in L$인 것은 정확히, 모든 $u_1, \dots, u_m$마다 어떤 $r$가 있어 모든 $i \in \{1, \dots, m\}$에서 $R(x, r \oplus u_i)$일 때이다.
3. (시프서–라우테만 정리)
   $$
   \mathsf{BPP} \subseteq \Sigma_2^{\mathrm{p}} \cap \Pi_2^{\mathrm{p}}
   $$
   이다. 특히 $\mathsf{BPP} \subseteq \mathsf{PH}$이다.
4. ($\mathsf{P} = \mathsf{NP}$라면) $\mathsf{P} = \mathsf{NP}$이면 $\mathsf{BPP} = \mathsf{P}$이다.

$\mathsf{BPP} \subseteq \mathsf{NP}$인지는 알려지지 않았다.
:::

:::english
Random strings, $\{0, 1\}^m$ and $\mathsf{BPP}$ are as in "the classes RP and BPP"; $\Sigma_2^{\mathrm{p}}$, $\Pi_2^{\mathrm{p}}$ and $\mathsf{PH}$ as in "the polynomial hierarchy"; $\mathsf{P}$ as in "polynomial-time function"; $\mathsf{NP}$ as in "certificates and NP"; numbers and input alphabets as in "time and space of a Turing machine". $0^0 = 1$.

**Shifts.** Let $m$ be a number and $r, u \in \{0, 1\}^m$. Write $r \oplus u$ for the word of length $m$ whose $i$-th letter is $1$ if the $i$-th letters of $r$ and $u$ differ and $0$ if they agree. For $S \subseteq \{0, 1\}^m$, the set of all $r \in \{0, 1\}^m$ with $r \oplus u \in S$ is called the **shift** of $S$ by $u$. For a number $k$ and $u_1, \dots, u_k \in \{0, 1\}^m$, we say that the shifts of $S$ by $u_1, \dots, u_k$ **cover** $\{0, 1\}^m$ if for every $r \in \{0, 1\}^m$ there is $i \in \{1, \dots, k\}$ with $r \oplus u_i \in S$.

The following hold.

1. (Covering lemma) Let $m$, $k$ be numbers, $S \subseteq \{0, 1\}^m$ and $\varepsilon \ge 0$ a real number.
   - (i) (Large sets) If $\{0, 1\}^m - S$ has at most $\varepsilon 2^m$ elements and $2^m \varepsilon^k < 1$, then there are $u_1, \dots, u_k \in \{0, 1\}^m$ such that the shifts of $S$ by $u_1, \dots, u_k$ cover $\{0, 1\}^m$.
   - (ii) (Small sets) If $S$ has at most $\varepsilon 2^m$ elements and $k \varepsilon < 1$, then for no $u_1, \dots, u_k \in \{0, 1\}^m$ do the shifts of $S$ cover $\{0, 1\}^m$.
2. (From probability to quantifiers) Let $A$ be an input alphabet, $L \subseteq A^*$ and $L \in \mathsf{BPP}$. There are $R \subseteq A^* \times \{0, 1\}^*$ in $\mathsf{P}$ and numbers $C, d \ge 1$ such that, with $m(n) = 120(Cn^d + C)^2$, the following hold for all $x \in A^*$. Here $m = m(|x|)$ and $r, u_1, \dots, u_m$ are elements of $\{0, 1\}^m$.
   - (i) $x \in L$ exactly when there are $u_1, \dots, u_m$ such that for every $r$ there is $i \in \{1, \dots, m\}$ with $R(x, r \oplus u_i)$.
   - (ii) $x \in L$ exactly when for all $u_1, \dots, u_m$ there is $r$ such that $R(x, r \oplus u_i)$ for every $i \in \{1, \dots, m\}$.
3. (Sipser–Lautemann theorem)
   $$
   \mathsf{BPP} \subseteq \Sigma_2^{\mathrm{p}} \cap \Pi_2^{\mathrm{p}}.
   $$
   In particular $\mathsf{BPP} \subseteq \mathsf{PH}$.
4. (If $\mathsf{P} = \mathsf{NP}$) If $\mathsf{P} = \mathsf{NP}$, then $\mathsf{BPP} = \mathsf{P}$.

It is not known whether $\mathsf{BPP} \subseteq \mathsf{NP}$.
:::

## 직관

벽에 무늬를 찍는 도장이 있다고 합시다. 벽을 거의 다 덮지만 군데군데 구멍이 난 도장이라면, 자리를 조금씩 옮겨 몇 번만 찍어도 벽이 빈틈없이 칠해집니다. 한 번 찍을 때 남은 구멍이 다음번에도 구멍일 일은 드물기 때문입니다. 거꾸로 도장이 아주 작으면 몇 번을 찍든 벽의 대부분이 남습니다. 여기서 벽은 $\{0, 1\}^m$이고, 도장은 $R(x, r)$인 동전 단어 $r$ 전체의 집합이며, 자리를 옮기는 것이 $\oplus$입니다.

이 비유가 필요한 까닭은 "확률이 크다"가 "있다"나 "모든"으로 곧바로 적히지 않기 때문입니다. $R(x, r)$인 $r$가 있는지를 묻는 것으로는 모자랍니다. $x \notin L$일 때도 잘못 수용하는 동전 단어가 조금은 있을 수 있습니다. 모든 $r$에서 $R(x, r)$인지를 물어도 마찬가지로 $x \in L$일 때 어긋납니다.

도장으로 바꾸어 물으면 두 경우가 깨끗하게 갈립니다. "몇 번 찍어서 벽을 다 덮을 수 있는가"는 "찍을 자리들이 있어, 벽의 모든 점이 덮인다"이므로 "있다" 하나와 "모든" 하나로 적힙니다. 점 하나가 덮였는지는 찍은 자리 $m$개를 차례로 보면 되니 다항 시간에 압니다. 이것이 (2)의 (i)이고, $\Sigma_2^{\mathrm{p}}$의 꼴입니다.

(2)의 (ii)는 같은 생각을 구멍의 집합에 쓴 것입니다. $x \in L$이면 구멍의 집합이 작아서 어떻게 밀어도 벽을 덮지 못합니다. 그래서 어떻게 $m$번을 찍든, 한 번도 구멍에 놓이지 않은 점이 있습니다. 이번에는 "모든"이 먼저 나오므로 $\Pi_2^{\mathrm{p}}$의 꼴입니다.

주의할 것은 찍는 횟수입니다. 큰 도장으로 덮을 만큼 많으면서 작은 도장으로는 덮지 못할 만큼 적어야 합니다. 다수결로 오류를 줄이면 동전 단어도 함께 길어지므로, 오류가 $\frac{1}{m}$보다 작아지는지를 셈으로 확인해야 합니다. 증명의 수 $60$과 $120$은 이 셈을 짧게 하려고 고른 것입니다.

## 증명

:::idea
길이 $m$인 $u$를 하나 뽑으면, 정해 둔 $r$에 대하여 $r \oplus u$는 $\{0, 1\}^m$에 고르게 놓인다. 그래서 $r$가 $k$번 모두 $S$를 벗어날 확률은 $\varepsilon^k$ 이하이고, 이것을 모든 $r$에 대해 더해도 $1$보다 작으면 덮는 밀기가 있다. 작은 집합은 $k$번 밀어도 개수가 모자란다. 다수결로 오류를 $\frac{1}{m}$보다 작게 줄여 두 경우를 가른다.
:::

:::hint
$r$를 정했을 때 $r \oplus u \in S$인 $u$는 몇 개인가? $u$를 정했을 때 $r \oplus u \in S$인 $r$는 몇 개인가?
:::

:::hint
처음 동전 단어의 길이가 $p \ge 1$일 때 $120p$번의 다수결을 하면 동전 단어의 길이는 $m = 120p^2$이 된다. 이때 오류는 $(\frac{1}{2})^{10p}$ 이하이다. $120p^2$과 $2^{10p}$을 견주어 보라.
:::

:::proof
[[randomized-polynomial-time|RP 와 BPP]]의 번호는 "RB", [[error-reduction-for-bpp|오류 확률 줄이기]]의 번호는 "ER", [[polynomial-hierarchy|다항 위계]]의 번호는 "PH", [[basic-polynomial-time-functions|단어를 다루는 다항 시간 함수]]의 번호는 "BF", [[closure-of-polynomial-time-functions|다항 시간 함수의 합성과 경우 나누기]]의 번호는 "CL", [[polynomial-time-list-operations|목록을 훑는 다항 시간 함수]]의 번호는 "LO", [[power-of-a-real-number|실수의 거듭제곱]]의 번호는 "PW"를 붙여 인용한다. 합성, 경우 나누기, 논리 연산과 대입은 CL (1)–(4)에 의한다. 실수의 부등식은 [[order-properties-of-reals|실수의 순서의 성질]]로 다룬다.

**준비.** $r, u \in \{0, 1\}^m$이면 자리마다 글자를 견주어 $r \oplus u = u \oplus r$와 $(r \oplus u) \oplus u = r$를 얻는다. 따라서 $u$를 정했을 때 $r$에 $r \oplus u$를 대응시키는 함수는 자기 자신이 역함수인 전단사 $\{0, 1\}^m \to \{0, 1\}^m$이다. $S \subseteq \{0, 1\}^m$이면 $r \oplus u \in S$인 $r$는 $|S|$개이고, 같은 까닭으로 $r$를 정했을 때 $r \oplus u \in S$인 $u$도 $|S|$개이다.

**(1)의 (i)** $\{0, 1\}^m$의 원소의 열 $u_1, \dots, u_k$를 길이 $km$인 단어 $w = u_1 \cdots u_k$로 적는다. $u_i$는 $w$의 길이 $m$인 $i$번째 토막이다. $r \in \{0, 1\}^m$마다, 어느 $i$에서도 $r \oplus u_i \in S$가 아닌 $w \in \{0, 1\}^{km}$ 전체의 사건을 $E_r$라 하자. 준비에 의해 $r \oplus u \in S$인 $u$는 $|S|$개이므로, 이런 $u$ 전체의 집합과 $I = \emptyset$에 ER (1)을 쓰면 $|E_r| = (2^m - |S|)^k$이다. 가정에 의해 $2^m - |S| \le \varepsilon 2^m$이므로, $\{0, 1\}^{km}$ 위의 균등 확률공간([[uniform-distribution|균등 분포]]의 (2))에서 PW (2)와 PW (6)의 (ii)에 의해
$$
P(E_r) = \frac{(2^m - |S|)^k}{(2^m)^k} \le \varepsilon^k
$$
이다. $r$는 $2^m$개이므로 [[properties-of-probability|확률의 성질]]의 (7)의 (i)에 의해 $E_r$들의 합집합의 확률은 $2^m \varepsilon^k$ 이하이고, 가정에 의해 $1$보다 작다. 따라서 어느 $E_r$에도 속하지 않는 $w$가 있고, 그 토막 $u_1, \dots, u_k$로 $S$를 민 것들은 $\{0, 1\}^m$을 덮는다.

**(1)의 (ii)** $u_1, \dots, u_k \in \{0, 1\}^m$이라 하고, $S$를 $u_i$로 민 것을 $F_i$라 하자. 준비에 의해 $|F_i| = |S|$이므로 $\{0, 1\}^m$ 위의 균등 확률공간에서 $P(F_i) \le \varepsilon$이다. 확률의 성질의 (7)의 (i)에 의해 $F_1, \dots, F_k$의 합집합의 확률은 $k\varepsilon$ 이하이고($k = 0$이면 $0$이다), $1$보다 작다. 따라서 어느 $F_i$에도 속하지 않는 $r \in \{0, 1\}^m$이 있다.

**(2)** RB (2)에 의해 $A$ 위의 언어 $L$의 $(\frac{2}{3}, \frac{1}{3})$-판정이 있다. 그 동전 단어의 길이를 $1$의 줄로 적은 함수는 BF (2)의 (iv)에 의해 $\mathsf{FP}$의 원소이므로, RB (1)에 의해 $C, d \ge 1$인 $(\frac{2}{3}, \frac{1}{3})$-판정 $(R_0, C, d)$도 있다. $p(n) = Cn^d + C$로 두면 모든 $n$에서 $p(n) \ge 1$이다. $K(n) = 60p(n) = 60Cn^d + 60C$로 두고 $R = (R_0)^{\mathrm{maj}}_K$라 하자. ER (2)에 의해 $R \in \mathsf{P}$이고, 그 동전 단어의 길이는
$$
2K(n)p(n) = 120p(n)^2 = m(n)
$$
이다.

$x \in A^*$를 정하고 $p = p(|x|)$, $m = m(|x|) = 120p^2$, $\varepsilon = (\frac{8}{9})^{60p}$으로 쓴다. $S = \{s \in \{0, 1\}^m : R(x, s)\}$라 하자. ER (4)에 의해
$$
\begin{aligned}
x \in L &\Rightarrow |\{0, 1\}^m - S| \le \varepsilon 2^m, \\
x \notin L &\Rightarrow |S| \le \varepsilon 2^m
\end{aligned}
$$
이다. 이제 $m\varepsilon < 1$과 $2^m \varepsilon^m < 1$을 보이자.

$2 \cdot 8^6 = 524288 < 531441 = 9^6$이므로 $(\frac{8}{9})^6 \le \frac{1}{2}$이고, PW (2)의 (ii)와 PW (6)의 (ii)에 의해 $\varepsilon \le (\frac{1}{2})^{10p}$이다. [[polynomial-time-binary-arithmetic|이진 단어의 산술]]의 (1)의 (iii)에 의해 $|\operatorname{bin}(p)| \le p$이고 따라서 $p < 2^p$이다. $120 \le 2^7$이고 $p \ge 1$이므로
$$
\begin{aligned}
m = 120p^2 &< 2^7 \cdot 2^p \cdot 2^p \\
&= 2^{2p + 7} \le 2^{10p}
\end{aligned}
$$
이다. 따라서 $m\varepsilon \le m(\frac{1}{2})^{10p} < 1$이다. $m \ge 120$이므로 $\varepsilon < \frac{1}{m} \le \frac{1}{2}$, 곧 $0 \le 2\varepsilon < 1$이고, $m \ge 1$이므로 PW (2)의 (iii)과 PW (6)의 (ii)에 의해 $2^m \varepsilon^m = (2\varepsilon)^m < 1$이다.

그러므로 $k = m$으로 (1)을 $S$에도, $\{0, 1\}^m - S$에도 쓸 수 있다.

(i) $x \in L$이면 (1)의 (i)에 의해 $S$를 민 것들이 $\{0, 1\}^m$을 덮는 $u_1, \dots, u_m$이 있다. $x \notin L$이면 (1)의 (ii)에 의해 그런 $u_1, \dots, u_m$이 없다. 덮는다는 것은 모든 $r$마다 $R(x, r \oplus u_i)$인 $i$가 있다는 것이다.

(ii) $T = \{0, 1\}^m - S$라 하자. $x \in L$이면 $|T| \le \varepsilon 2^m$이므로 (1)의 (ii)에 의해, 모든 $u_1, \dots, u_m$마다 어느 $i$에서도 $r \oplus u_i \in T$가 아닌 $r$, 곧 모든 $i$에서 $R(x, r \oplus u_i)$인 $r$가 있다. $x \notin L$이면 $\{0, 1\}^m - T = S$의 원소가 $\varepsilon 2^m$개 이하이므로 (1)의 (i)에 의해 $T$를 민 것들이 $\{0, 1\}^m$을 덮는 $u_1, \dots, u_m$이 있다. 이 $u_1, \dots, u_m$에서는 모든 $r$마다 $R(x, r \oplus u_i)$가 아닌 $i$가 있으므로, (ii)의 조건이 성립하지 않는다.

**(3)** $L \in \mathsf{BPP}$이고 $L \subseteq A^*$인 입력 알파벳 $A$를 잡아 (2)의 $R$과 $m(n)$을 쓴다. BF (2)의 (ii)와 (iv)에 의해 $x$에서 값이 $1^{m(|x|)}$, $1^{m(|x|)^2}$인 함수는 $\mathsf{FP}$의 원소이다. $u_1, \dots, u_m \in \{0, 1\}^m$을 길이 $m^2$인 단어 하나 $w = u_1 \cdots u_m$으로 묶으면, 이런 열과 $w \in \{0, 1\}^{m^2}$은 하나씩 대응한다. 관계
$$
\begin{aligned}
D_1 &= \{(x, w) : |w| = m(|x|)^2\}, \\
D_2 &= \{(x, r) : |r| = m(|x|)\}
\end{aligned}
$$
는 $A^* \times \{0, 1\}^*$의 부분집합이고 BF (4)의 (i)에 의해 $\mathsf{P}$에 속한다. 두 범위는 $x$만으로 정해지고, 단어의 길이는 $m(|x|)^2$ 이하이다. $m(n)^2$은 [[time-and-space-of-a-turing-machine|튜링 기계의 시간과 공간]]의 (2)의 (i), (ii)에 의해 다항식으로 유계이다.

$i < m(|x|)$일 때 $w$의 $i + 1$번째 토막은 $\operatorname{take}(\operatorname{drop}(w, 1^{i \cdot m(|x|)}), 1^{m(|x|)})$이므로, BF (2)의 (ii)와 BF (3)의 (i)에 의해 $(1^i, x, w)$의 $\mathsf{FP}$의 원소인 함수의 값이다. 또 $r, u \in \{0, 1\}^*$에서, $j < |r|$인 $j$마다 $\operatorname{at}(r, 1^{j+1}) = \operatorname{at}(u, 1^{j+1})$이면 $0$, 아니면 $1$을 차례로 적은 단어는 BF (3)의 (ii)와 LO (2)의 (i)에 의해 $\mathsf{FP}$의 원소인 함수의 값이고, $|r| = |u|$이면 $r \oplus u$이다. 이 두 함수를 $R$에 대입하면, "$w$의 $i + 1$번째 토막 $u$에 대하여 $R(x, r \oplus u)$이다"를 $D_1$, $D_2$의 범위에서 나타내는 $(1^i, x, w, r)$의 관계 $Q \in \mathsf{P}$를 얻는다. LO (4)의 (i)에 의해
$$
\begin{aligned}
V_1 &= \{(x, w, r) : Q(1^i, x, w, r)\text{인} \\
&\qquad i < m(|x|)\text{가 있다}\}, \\
V_2 &= \{(x, w, r) : \text{모든 } i < m(|x|)\text{에서} \\
&\qquad Q(1^i, x, w, r)\}
\end{aligned}
$$
도 $\mathsf{P}$에 속한다. (2)의 (i)에 의해 $x \in L$인 것은 정확히 $D_1(x, w)$인 어떤 $w$가 있어 $D_2(x, r)$인 모든 $r$에서 $V_1(x, w, r)$일 때이고, (2)의 (ii)에 의해 $x \in L$인 것은 정확히 $D_1(x, w)$인 모든 $w$마다 $D_2(x, r)$이고 $V_2(x, w, r)$인 $r$가 있을 때이다. $k = 2$, $B_1 = B_2 = \{0, 1\}$인 PH (2)에 의해 앞의 것에서 $L \in \Sigma_2^{\mathrm{p}}$, 뒤의 것에서 $L \in \Pi_2^{\mathrm{p}}$이다. $\Sigma_2^{\mathrm{p}} \subseteq \mathsf{PH}$는 $\mathsf{PH}$의 정의이다.

**(4)** $\mathsf{P} = \mathsf{NP}$이면 [[collapse-of-the-polynomial-hierarchy|다항 위계의 무너짐]]의 (4)에 의해 $\mathsf{PH} = \mathsf{P}$이므로 (3)에 의해 $\mathsf{BPP} \subseteq \mathsf{P}$이다. RB (5)에 의해 $\mathsf{P} \subseteq \mathsf{BPP}$이므로 두 모임은 같다.
:::

## 예시와 반례

:::example[길이 2 인 단어에서 덮어 보기]
$m = 2$, $S = \{00, 01, 10\}$이라 합시다. $S$에 없는 단어는 $11$ 하나이므로 $\varepsilon = \frac{1}{4}$입니다. $k = 2$이면 $2^m \varepsilon^k = 4 \cdot \frac{1}{16} = \frac{1}{4} < 1$이므로 (1)의 (i)에 의해 두 번 밀어 덮을 수 있습니다. 실제로 $u_1 = 00$으로 민 것은 $S$ 자신이어서 $11$만 남고, $u_2 = 01$이면 $11 \oplus 01 = 10 \in S$이므로 $11$도 덮입니다. 두 단어를 뽑는 $16$가지 가운데 덮지 못하는 것은 $u_1 = u_2$인 네 가지뿐입니다.

이번에는 $S = \{00\}$이라 합시다. 역시 $\varepsilon = \frac{1}{4}$이고, 민 것은 원소가 하나뿐입니다. $k = 3$이면 $k\varepsilon = \frac{3}{4} < 1$이고 정말로 세 번으로는 네 단어를 덮지 못합니다. $k = 4$이면 $k\varepsilon = 1$이고 $00$, $01$, $10$, $11$로 밀어 덮을 수 있습니다. 그래서 (1)의 (ii)의 조건 $k\varepsilon < 1$을 $k\varepsilon \le 1$로 바꿀 수 없습니다.
:::

:::example[가장 짧은 동전에서의 수]
처음 동전 단어의 길이가 $p = 1$이면 (2)의 다수결은 $120$번이고 $m = 120$입니다. 오류의 어림은 $(\frac{8}{9})^{60}$으로 약 $0.00085$이고, $m$을 곱하면 약 $0.102$로 $1$보다 작습니다. $\Sigma_2^{\mathrm{p}}$의 꼴로 적을 때 첫째 증명서 $w$의 길이는 $m^2 = 14400$이고 둘째 단어 $r$의 길이는 $120$입니다. 수가 크지만 $p$의 다항식이라는 것만 중요합니다.
:::

:::counterexample[오류를 줄이지 않고 밀면]
$x \notin L$이고 $m \ge 4$이며, 잘못 수용하는 동전 단어가 $00$으로 시작하는 것 전부라고 합시다. 그 비율은 $\frac{1}{4}$이므로 오류 $\frac{1}{3}$ 이하라는 조건에 맞습니다. 그런데 $00$, $01$, $10$, $11$ 뒤에 각각 $0$을 $m - 2$개 붙인 네 단어로 이 집합을 밀면 $\{0, 1\}^m$이 덮입니다. 나머지 $m - 4$개의 $u_i$는 아무것이나 잡으면 됩니다. $x \notin L$인데도 (2)의 (i)의 조건이 성립하게 되므로, 이 판정을 그대로 쓰면 틀린 답을 얻습니다. 비율이 상수이면 밀기를 $m$번까지 허락할 때 작은 집합도 덮을 수 있습니다. 그래서 오류를 $\frac{1}{m}$보다 작게 줄입니다.
:::

## 확인 질문

:::check[밀기를 m 개보다 적게 써도 될까요?]
됩니다. (1)의 두 조건 $2^m \varepsilon^k < 1$과 $k\varepsilon < 1$이 함께 성립하기만 하면 됩니다. 예를 들어 $m = 100$이고 $\varepsilon = (\frac{1}{2})^{10}$이면 $k = 11$로 충분합니다. $2^{100} \cdot (\frac{1}{2})^{110} < 1$이고 $11 \cdot (\frac{1}{2})^{10} < 1$이기 때문입니다. $k = m$으로 둔 것은 셈을 간단히 하려는 것입니다.
:::

:::check[BPP 와 P 가 다르다는 것을 증명하면 무엇이 따라올까요?]
$\mathsf{P} \ne \mathsf{NP}$가 따라옵니다. (4)의 대우입니다. 그러므로 동전이 다항 시간 계산에 정말로 도움이 된다는 것을 증명하는 일은 $\mathsf{P} \ne \mathsf{NP}$를 증명하는 것만큼은 어렵습니다. 이것은 $\mathsf{BPP} \subseteq \mathsf{NP}$라는 말이 아닙니다. (3)이 주는 것은 한정 기호 둘을 쓰는 모임에 속한다는 것까지입니다.
:::
