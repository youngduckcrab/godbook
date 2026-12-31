---
title: 파이스텔 순열과 두세 라운드의 공격
title_en: Feistel Permutations and Attacks on Two and Three Rounds
aliases: [파이스텔 구조, 파이스텔 연결망, 라운드 함수, Feistel network, Feistel cipher, round function, attack on three-round Feistel]
kind: theorem
field: computer-science
msc: ["94A60"]
level: undergrad
summary: 단어를 반으로 나누고 한쪽에 다른 쪽의 함숫값을 더하는 파이스텔 순열은 어떤 함수로 만들어도 순열이고, 역도 같은 꼴이다. 이것을 한 번이나 두 번 하면 앞쪽으로만 물어도, 세 번 하면 양쪽으로 물어서 균등한 무작위 순열과 구별된다는 것을 라운드 함수가 무엇이든 통하는 공격으로 증명한다.
requires: [pseudorandom-permutation, adversary-with-queries, computational-indistinguishability, boolean-circuit, function-composition, inverse-function, uniform-distribution, properties-of-probability, order-properties-of-reals]
proof: full
sources:
  - ref: trevisan-cryptography-lecture-notes
    loc: "12.2절 Feistel Permutations, p. 76–77, Exercise 14 를 포함한다"
    checked: original
    note: "역의 식과 한 번, 두 번 했을 때의 약점은 출처에 있다. 세 번의 공격은 출처가 풀이 없이 낸 연습문제이고, (4)의 공격과 확률의 계산은 이 항목이 쓴 것이다. 두 번의 공격에서 쓰는 질문도 출처와 같은 꼴이다."
  - ref: barak-intensive-introduction-to-cryptography
    loc: "#PRPfromPRF 의 증명, lec_05_prf-from-prg.md:201–213; #feistelrounds, lec_05_prf-from-prg.md:227–228"
    checked: original
    note: "한쪽 반을 그대로 두고 다른 쪽에 함숫값을 더하는 꼴로 적어 두 반을 맞바꾸지 않는다. #feistelrounds 는 한두 번으로는 모자란다는 것을 연습으로 남기고, 뒤쪽 반을 고정하고 앞쪽 반을 바꾸는 질문을 귀띔한다. (3)의 질문이 그런 꼴이다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-30
---

:::statement
$x \oplus y$, 공격자와 그 크기, 이점은 [[adversary-with-queries|공격자와 응답자]]와 [[computational-indistinguishability|계산으로 구별되지 않음]]의 것이고, $[\varphi]$, $[\varphi^{\pm}]$, 균등한 무작위 순열은 [[pseudorandom-permutation|의사난수 순열]]의 것이다. $n \ge 1$은 정수이다. $\{0, 1\}^{2n}$의 단어를 길이 $n$인 두 단어의 쌍 $(x, y)$로 쓴다.

**파이스텔 순열.** 함수 $f : \{0, 1\}^n \to \{0, 1\}^n$에 대하여
$$
D_f(x, y) = (y,\ f(y) \oplus x)
$$
로 정한 $D_f : \{0, 1\}^{2n} \to \{0, 1\}^{2n}$을 $f$의 **파이스텔 순열**(Feistel permutation)이라 한다. 함수 $f_1, \dots, f_r : \{0, 1\}^n \to \{0, 1\}^n$($r \ge 1$)에 대하여
$$
\begin{aligned}
&\Psi(f_1, \dots, f_r) \\
&\quad = D_{f_r} \circ \cdots \circ D_{f_2} \circ D_{f_1}
\end{aligned}
$$
로 두고, 이것을 **$r$라운드 파이스텔 순열**, $f_i$를 $i$번째 **라운드 함수**라 한다.

아래의 $\pi$는 $\{0, 1\}^{2n}$의 균등한 무작위 순열이고, $f_1, f_2, f_3$은 아무 함수이다. 어떤 유한 확률공간에서 뽑은 것이어도 된다.

1. (순열) $D_f$는 전단사이고 역함수는
   $$
   D_f^{-1}(z, w) = (f(z) \oplus w,\ z)
   $$
   이다. 따라서 $\Psi(f_1, \dots, f_r)$는 전단사이다. $\sigma(x, y) = (y, x)$라 하면
   $$
   \begin{aligned}
   &\Psi(f_1, \dots, f_r)^{-1} \\
   &\quad = \sigma \circ \Psi(f_r, \dots, f_1) \circ \sigma
   \end{aligned}
   $$
   이다.
2. (한 라운드) $\Psi(f_1)$로 답하는 응답자와 $[\pi]$를 이점 $1 - 2^{-n}$으로 구별하는, 질문을 한 번 하고 크기가 $2n$ 이하인 공격자가 있다. 공격자는 $f_1$에 관계없이 같다.
3. (두 라운드) $\Psi(f_1, f_2)$로 답하는 응답자와 $[\pi]$를 이점
   $$
   1 - \frac{2^n}{4^n - 1}
   $$
   으로 구별하는, 질문을 두 번 하고 크기가 $5n$ 이하인 공격자가 있다. 공격자는 $f_1$, $f_2$에 관계없이 같다.
4. (세 라운드, 양쪽으로 묻기) $n \ge 2$라 하자. $\Psi = \Psi(f_1, f_2, f_3)$일 때 $[\Psi^{\pm}]$와 $[\pi^{\pm}]$를
   $$
   1 - \frac{1}{4^n - 1} - \frac{2^n}{4^n - 2}
   $$
   이상의 이점으로 구별하는, 질문을 세 번 하고 크기가 $9n + 1$ 이하인 공격자가 있다. 공격자는 $f_1$, $f_2$, $f_3$에 관계없이 같다.
:::

:::english
The word $x \oplus y$, adversaries, their size and advantage, $[\varphi]$, $[\varphi^{\pm}]$ and uniformly random permutations are as in the corresponding entries. Let $n \ge 1$ be an integer. Words in $\{0, 1\}^{2n}$ are written as pairs $(x, y)$ of words of length $n$.

**Feistel permutations.** For a function $f : \{0, 1\}^n \to \{0, 1\}^n$, the map $D_f : \{0, 1\}^{2n} \to \{0, 1\}^{2n}$ defined by
$$
D_f(x, y) = (y,\ f(y) \oplus x)
$$
is called the **Feistel permutation** of $f$. For functions $f_1, \dots, f_r : \{0, 1\}^n \to \{0, 1\}^n$ ($r \ge 1$) put
$$
\begin{aligned}
&\Psi(f_1, \dots, f_r) \\
&\quad = D_{f_r} \circ \cdots \circ D_{f_2} \circ D_{f_1},
\end{aligned}
$$
called the **$r$-round Feistel permutation**; $f_i$ is its $i$th **round function**.

Below, $\pi$ is a uniformly random permutation of $\{0, 1\}^{2n}$ and $f_1, f_2, f_3$ are arbitrary functions, possibly drawn from some finite probability space.

1. (Permutations) $D_f$ is a bijection with inverse
   $$
   D_f^{-1}(z, w) = (f(z) \oplus w,\ z).
   $$
   Hence $\Psi(f_1, \dots, f_r)$ is a bijection. With $\sigma(x, y) = (y, x)$,
   $$
   \begin{aligned}
   &\Psi(f_1, \dots, f_r)^{-1} \\
   &\quad = \sigma \circ \Psi(f_r, \dots, f_1) \circ \sigma.
   \end{aligned}
   $$
2. (One round) There is an adversary making one query, of size at most $2n$, distinguishing the responder answering with $\Psi(f_1)$ from $[\pi]$ with advantage $1 - 2^{-n}$. The adversary does not depend on $f_1$.
3. (Two rounds) There is an adversary making two queries, of size at most $5n$, distinguishing the responder answering with $\Psi(f_1, f_2)$ from $[\pi]$ with advantage
   $$
   1 - \frac{2^n}{4^n - 1}.
   $$
   The adversary does not depend on $f_1$, $f_2$.
4. (Three rounds, queries in both directions) Let $n \ge 2$ and $\Psi = \Psi(f_1, f_2, f_3)$. There is an adversary making three queries, of size at most $9n + 1$, distinguishing $[\Psi^{\pm}]$ from $[\pi^{\pm}]$ with advantage at least
   $$
   1 - \frac{1}{4^n - 1} - \frac{2^n}{4^n - 2}.
   $$
   The adversary does not depend on $f_1$, $f_2$, $f_3$.
:::

## 직관

두 사람이 나란히 앉아 있습니다. 한 번의 라운드에서 오른쪽 사람은 그대로 왼쪽으로 옮겨 앉고, 왼쪽 사람은 오른쪽 사람을 보고 정한 옷을 덧입은 뒤 오른쪽으로 갑니다. 되돌릴 때는 옷을 벗기면 됩니다. 어떤 옷인지는 옷을 입지 않고 옮겨 앉은 사람을 보면 알 수 있습니다. 그래서 $f$가 전단사가 아니어도, 아무리 뒤죽박죽이어도 한 라운드는 되돌릴 수 있습니다. 함수를 순열로 바꾸는 값싼 방법입니다.

한 라운드로는 부족합니다. 입력의 오른쪽 반이 그대로 출력의 왼쪽 반에 나타납니다. 두 라운드이면 모든 글자가 한 번은 옷을 입지만, 오른쪽 반이 같은 두 입력은 첫 라운드에서 똑같은 옷을 입습니다. 그래서 왼쪽 반의 차이가 출력에 그대로 남습니다.

세 라운드에서는 앞쪽으로만 물어서는 이런 흔적을 찾기 어렵습니다. 그러나 되돌리는 질문을 할 수 있으면 다릅니다. 두 출력을 보고 섞은 새 출력을 하나 만들어 되돌리면, 가운데 라운드에서 처음 두 계산과 똑같은 옷이 쓰여 옷이 서로 지워집니다. 남는 것은 공격자가 미리 계산할 수 있는 단어입니다.

세 공격은 모두 $f_i$가 무엇인지 묻지 않습니다. 라운드 함수를 더 복잡하게 만들어도 소용이 없고, 라운드를 늘려야 합니다.

## 증명

:::idea
라운드마다의 두 반을 식으로 적고, 같은 $f_i$ 값이 두 번 더해져 사라지는 질문을 고른다. 균등한 무작위 순열에서 같은 우연이 일어날 확률은 가능한 답을 세어 구한다.
:::

:::hint
$(L_0, R_0)$에서 시작해 $i$번째 라운드 뒤를 $(L_i, R_i)$라 하면 $L_i = R_{i-1}$, $R_i = L_{i-1} \oplus f_i(R_{i-1})$이다. 두 라운드 뒤의 왼쪽 반은 $R_1 = L_0 \oplus f_1(R_0)$이다.
:::

:::hint
세 라운드에서는 $R_0$이 같은 두 입력을 묻는다. 둘째 출력의 오른쪽 반에 두 왼쪽 반의 차를 더해 되돌리면, 그 계산의 $R_1$이 첫째 입력의 $R_1$과 같아진다.
:::

:::proof
$i$번째 라운드 뒤의 두 반을 $(L_i, R_i)$로 쓴다. $L_i = R_{i-1}$이고 $R_i = L_{i-1} \oplus f_i(R_{i-1})$이다. 게이트의 수는 [[adversary-with-queries|공격자와 응답자]]의 (4)의 표로 센다.

**(1)** $D_f(x, y) = (y, f(y) \oplus x)$에 적힌 역의 식을 적용하면 $(f(y) \oplus f(y) \oplus x, y) = (x, y)$이고, $D_f(f(z) \oplus w, z) = (z, f(z) \oplus f(z) \oplus w) = (z, w)$이다. 따라서 두 함수는 서로의 [[inverse-function|역함수]]이다. 전단사의 [[function-composition|합성]]은 전단사이고, 그 역은 역함수들을 거꾸로 합성한 것이다. 또
$$
\begin{aligned}
&\sigma(D_f(\sigma(z, w))) = \sigma(D_f(w, z)) \\
&= \sigma(z, f(z) \oplus w) \\
&= (f(z) \oplus w, z) = D_f^{-1}(z, w)
\end{aligned}
$$
이다. $\sigma \circ \sigma$는 항등함수이므로
$$
\begin{aligned}
&\Psi(f_1, \dots, f_r)^{-1} \\
&= D_{f_1}^{-1} \circ \cdots \circ D_{f_r}^{-1} \\
&= \sigma \circ D_{f_1} \circ \cdots \circ D_{f_r} \circ \sigma
\end{aligned}
$$
이고 이것이 적힌 식이다.

**(2)** $(0^n, 0^n)$을 물어 답의 왼쪽 반이 $0^n$이면 $1$을 낸다. 정해 둔 단어와 견주므로 크기는 $2n$ 이하이다. $\Psi(f_1)$에서는 $L_1 = R_0 = 0^n$이므로 늘 $1$이다. $\pi(0^{2n})$은 $\{0, 1\}^{2n}$에서 균등하므로 $[\pi]$에서는 확률이 $2^{-n}$이다.

**(3)** $u = (0^n, 0^n)$과 $u' = (1^n, 0^n)$을 묻고, 답의 왼쪽 반을 $S$, $S'$이라 할 때 $S \oplus S' = 1^n$이면 $1$을 낸다. $\oplus$에 $4n$개, 논리곱에 $n - 1$개의 게이트가 들어 크기는 $5n$ 이하이다. 두 라운드 뒤의 왼쪽 반은 $L_2 = R_1 = L_0 \oplus f_1(R_0)$이므로 $S \oplus S' = 0^n \oplus 1^n = 1^n$이고 늘 $1$이다.

$[\pi]$에서는 [[pseudorandom-permutation|의사난수 순열]]의 (1)에 의해 $(\pi(u), \pi(u'))$이 서로 다른 단어의 쌍 $4^n(4^n - 1)$개에서 균등하다. $S \oplus S' = 1^n$인 쌍은 첫째 답이 $4^n$가지이고, 그때마다 $S'$은 하나, 오른쪽 반은 $2^n$가지이며, $S \ne S'$이므로 두 답은 저절로 다르다. 따라서 확률은 $2^n/(4^n - 1)$이다.

**(4)** $\Delta \in \{0, 1\}^n$을 첫 글자만 $1$인 단어라 하자. 공격자는 다음과 같이 한다.
- 앞쪽으로 $u = (0^n, 0^n)$과 $u' = (\Delta, 0^n)$을 물어 답 $(S, T)$와 $(S', T')$을 듣는다.
- 거꾸로 $w = (S', T' \oplus \Delta)$를 물어 답 $(X, Y)$를 듣는다.
- $Y = S \oplus S'$이면 $1$, 아니면 $0$을 낸다.

$\Delta$를 더하는 것은 글자 하나를 뒤집는 것이므로 게이트 하나이고, $\oplus$에 $4n$개, 견주기에 $5n$개 이하가 든다. 크기는 $9n + 1$ 이하이다.

*$[\Psi^{\pm}]$에서.* $c = f_1(0^n)$으로 두면 $u$의 계산에서 $R_1 = c$이고, $u'$의 계산에서 $R_1' = \Delta \oplus c$이다. $L_1 = L_1' = 0^n$이므로 $S = L_3 = R_2 = f_2(c)$이다. 또 $T' = R_3' = L_2' \oplus f_3(R_2') = \Delta \oplus c \oplus f_3(S')$이다. 따라서 $T' \oplus \Delta = c \oplus f_3(S')$이다. $w$로 끝나는 계산의 두 반을 $(L_i'', R_i'')$이라 하면
$$
\begin{aligned}
R_2'' &= L_3'' = S', \\
R_1'' &= L_2'' = R_3'' \oplus f_3(R_2'') \\
&= c \oplus f_3(S') \oplus f_3(S') = c, \\
R_0'' &= L_1'' = R_2'' \oplus f_2(R_1'') \\
&= S' \oplus f_2(c) = S' \oplus S
\end{aligned}
$$
이다. $Y = R_0''$이므로 늘 $1$을 낸다.

*$[\pi^{\pm}]$에서.* $w \ne \pi(u')$이다. $w = \pi(u)$인 사건을 $E$라 하자. $\pi(u)$가 무엇이든 이것은 $\pi(u')$이 정해진 단어 하나 $(S, T \oplus \Delta)$라는 말이고, $\pi(u')$은 $\pi(u)$가 아닌 $4^n - 1$개의 단어에서 균등하므로 $P(E) = 1/(4^n - 1)$이다. $E$가 일어나지 않으면, $\pi(u)$와 $\pi(u')$이 정해졌을 때 $w$는 둘과 다른 정해진 단어이고 $\pi^{-1}(w)$는 $u$, $u'$이 아닌 $4^n - 2$개의 단어에서 균등하다. 의사난수 순열의 (1)에서 $d = 3$일 때와 $d = 2$일 때의 확률의 비가 $1/(4^n - 2)$이기 때문이다. 이 가운데 오른쪽 반이 $S \oplus S'$인 것은 $2^n$개 이하이다. 따라서 $1$을 낼 확률은
$$
\frac{1}{4^n - 1} + \frac{2^n}{4^n - 2}
$$
이하이다. 이점은 $1$에서 이 확률을 뺀 것 이상이다. $n = 1$이면 이 수가 $1$보다 커서 아무것도 말하지 않으므로 $n \ge 2$로 두었다.
:::

## 예시와 반례

:::example[두 글자 단어의 한 라운드]
$n = 1$이고 $f(0) = f(1) = 1$이라 합시다. $D_f(x, y) = (y, 1 \oplus x)$이므로 $00 \to 01$, $01 \to 11$, $11 \to 10$, $10 \to 00$입니다. $f$는 두 값이 같은 상수함수인데도 $D_f$는 네 단어를 한 바퀴 도는 순열입니다.
:::

:::example[공격의 이점을 수로]
$n = 2$이면 (3)의 이점은 $1 - \frac{4}{15} = \frac{11}{15}$이고, (4)의 하한은 $1 - \frac{1}{15} - \frac{4}{14} = \frac{68}{105}$로 약 $0.65$입니다. $n = 64$이면 세 공격의 이점은 모두 $1 - 2^{-63}$보다 큽니다. 게이트 $577$개와 질문 세 번이면, 라운드 함수가 완전히 무작위인 세 라운드 파이스텔 순열도 양쪽으로 답하는 균등한 무작위 순열과 구별됩니다.
:::

:::counterexample[세 라운드의 앞쪽 질문만으로는 이 공격을 할 수 없다]
(4)의 공격에서 셋째 질문을 앞쪽으로 바꾸면 통하지 않습니다. $w$를 앞쪽으로 물으면 답은 $\Psi(w)$이고, 그 계산의 첫 라운드는 $f_1(T' \oplus \Delta)$를 씁니다. 이 값은 앞의 두 계산에 나온 적이 없을 수 있으므로 지워지지 않습니다. 이 공격이 되돌리는 질문을 썼다는 것은 강한 의사난수 순열이 아니라는 것만 보여 주고, 앞쪽으로만 묻는 공격자에 대해서는 아무 말도 하지 않습니다.
:::

## 확인 질문

:::check[라운드 함수가 모두 $0^n$을 값으로 하는 상수함수이면 $\Psi(f_1, f_2)$는 어떤 순열인가?]
$D_f = \sigma$이므로 두 반을 두 번 맞바꾸는 항등함수입니다. (3)의 공격에서 $S \oplus S' = 1^n$인 것도 바로 보입니다. $S = 0^n$, $S' = 1^n$입니다.
:::

:::check[$\Psi(f_1, f_2, f_3)$을 계산하는 회로가 있으면 그 역을 계산하는 회로는 따로 만들어야 하는가?]
아닙니다. (1)에 의해 라운드 함수의 순서를 뒤집어 넣고 들어갈 때와 나올 때 두 반을 맞바꾸면 됩니다. 맞바꾸는 데는 게이트가 들지 않습니다. $f_i$를 계산하는 회로만 있으면 되고 $f_i$의 역은 필요 없습니다.
:::
